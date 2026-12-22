# Sets page.last_modified_at from git history so jekyll-sitemap emits <lastmod>.
#
# The date is the newest commit touching the page's own source file or any
# layout in its layout chain. Shared includes (header, footer) are ignored on
# purpose: a footer tweak is not a content change, and Google only trusts
# lastmod when it tracks real content edits.
#
# A page can override the value with `last_modified_at:` in its front matter.
# Requires full git history in CI (actions/checkout fetch-depth: 0); with a
# shallow clone every page would get the same date.

require "time"
require "open3"

module GitLastModified
  @cache = {}

  def self.commit_time(site_source, relative_path)
    return @cache[relative_path] if @cache.key?(relative_path)

    out, _err, status = Open3.capture3(
      "git", "log", "-1", "--format=%cI", "--", relative_path.sub(%r{\A/+}, ""),
      chdir: site_source
    )
    stamp = status.success? ? out.strip : ""
    @cache[relative_path] = stamp.empty? ? nil : Time.iso8601(stamp)
  rescue StandardError
    @cache[relative_path] = nil
  end

  def self.layout_paths(site, layout_name)
    paths = []
    seen = {}
    while layout_name && !seen[layout_name]
      seen[layout_name] = true
      layout = site.layouts[layout_name]
      break unless layout

      paths << layout.relative_path
      layout_name = layout.data["layout"]
    end
    paths
  end

  # { "/assets/files/x.pdf" => "YYYY-MM-DD" } for document-sitemap.xml.
  def self.file_dates(site_source)
    out, _err, status = Open3.capture3(
      "git", "log", "--format=@%cs", "--name-only", "--", "assets/files",
      chdir: site_source
    )
    return {} unless status.success?

    date = nil
    out.each_line(chomp: true).with_object({}) do |line, dates|
      if line.start_with?("@")
        date = line[1..]
      elsif !line.empty?
        dates["/#{line}"] ||= date
      end
    end
  end

  def self.reset
    @cache = {}
  end
end

Jekyll::Hooks.register :site, :pre_render do |site|
  GitLastModified.reset
  site.data["file_last_modified"] = GitLastModified.file_dates(site.source)
  site.pages.each do |page|
    next if page.data.key?("last_modified_at")
    next unless page.html? || page.output_ext == ".html"

    candidates = [page.relative_path] + GitLastModified.layout_paths(site, page.data["layout"])
    times = candidates.filter_map { |path| GitLastModified.commit_time(site.source, path) }
    page.data["last_modified_at"] = times.max if times.any?
  end
end
