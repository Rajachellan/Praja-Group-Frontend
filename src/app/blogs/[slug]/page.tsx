import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  ChevronRight,
  Clock,
  PhoneCall,
  Sparkles,
  Tag,
} from 'lucide-react';
import {
  BlogContentValue,
  IBlog,
  IBlogImage,
  ITiptapMark,
  ITiptapNode,
} from '../../../types/blog';
import BlogFaqAccordion from '../../components/BlogFaqAccordion';
import {
  formatDate,
  estimateReadingTime,
  parseBlogContent,
} from '../../../lib/utils';
import {
  BlogShareActions,
  BlogTableOfContents,
  ReadingProgressBar,
  TocHeading,
} from './BlogInteractiveElements';

interface PublicBlogDetailProps {
  params: Promise<{ slug: string }>;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.prajhagroup.com/api';
const ASSET_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, '');

function extractImageUrl(imageField?: IBlogImage | string): string {
  if (!imageField) return '';
  return typeof imageField === 'string' ? imageField : imageField.url || '';
}

function resolveAssetUrl(raw?: string): string | null {
  if (!raw) return null;
  if (
    raw.startsWith('http://') ||
    raw.startsWith('https://') ||
    raw.startsWith('data:')
  ) {
    return raw;
  }
  return `${ASSET_BASE_URL}${raw.startsWith('/') ? '' : '/'}${raw}`;
}

function getBlogCoverImage(blog: IBlog): string | null {
  const rawImage =
    blog.images ||
    extractImageUrl(blog.mainImage) ||
    extractImageUrl(blog.coverImage) ||
    extractImageUrl(blog.featuredImage) ||
    '';
  return resolveAssetUrl(rawImage);
}

async function fetchPublicBlog(slug: string): Promise<IBlog | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs/slug/${slug}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || data.blog || null;
  } catch {
    return null;
  }
}

async function fetchRelatedBlogs(
  currentSlug: string,
  category?: string
): Promise<IBlog[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs?status=publish`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    const list: IBlog[] = Array.isArray(data.data)
      ? data.data
      : Array.isArray(data.blogs)
        ? data.blogs
        : [];

    const others = list.filter((item) => item.slug && item.slug !== currentSlug);
    const sameCategory = category
      ? others.filter(
          (item) =>
            item.category?.toLowerCase() === category.toLowerCase()
        )
      : [];
    const rest = others.filter(
      (item) => !sameCategory.some((sc) => sc.slug === item.slug)
    );

    return [...sameCategory, ...rest].slice(0, 3);
  } catch {
    return [];
  }
}

function slugifyHeading(text: string): string {
  const base = text
    .toLowerCase()
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return base || 'section';
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function enhanceHtmlContent(rawHtml: string): {
  html: string;
  headings: TocHeading[];
} {
  const headings: TocHeading[] = [];
  const usedIds = new Map<string, number>();

  const nextUniqueId = (text: string) => {
    const base = slugifyHeading(text);
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  // 1. Add anchor IDs to h2 & h3 elements and collect TOC items
  let html = rawHtml.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (match, levelStr: string, attrs: string, inner: string) => {
      const plainText = stripHtmlTags(inner);
      if (!plainText) return match;

      const existingIdMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
      const id = existingIdMatch ? existingIdMatch[1] : nextUniqueId(plainText);

      headings.push({
        id,
        text: plainText,
        level: Number(levelStr),
      });

      if (existingIdMatch) return match;
      return `<h${levelStr} id="${id}"${attrs}>${inner}</h${levelStr}>`;
    }
  );

  // 2. Wrap bare <table> blocks in a responsive scroll container
  html = html.replace(
    /(<div[^>]*class=["'][^"']*blog-table-wrap[^"']*["'][^>]*>\s*)?<table\b[^>]*>[\s\S]*?<\/table>/gi,
    (match, existingWrap?: string) => {
      if (existingWrap) return match;
      return `<div class="blog-table-wrap">${match}</div>`;
    }
  );

  // 3. Resolve relative image URLs inside HTML content
  html = html.replace(
    /<img([^>]*?)\ssrc=["']([^"']+)["']([^>]*)>/gi,
    (_match, before: string, src: string, after: string) => {
      const resolved = resolveAssetUrl(src) || src;
      const hasLoading = /\bloading\s*=/i.test(`${before} ${after}`);
      return `<img${before} src="${resolved}"${hasLoading ? '' : ' loading="lazy"'}${after}>`;
    }
  );

  return { html, headings };
}

function getTiptapNodeText(node?: ITiptapNode): string {
  if (!node) return '';
  if (node.type === 'text') return node.text || '';
  if (!node.content) return '';
  return node.content.map(getTiptapNodeText).join('').trim();
}

function collectTiptapHeadings(doc: ITiptapNode): {
  headings: TocHeading[];
  headingIds: Map<ITiptapNode, string>;
} {
  const headings: TocHeading[] = [];
  const headingIds = new Map<ITiptapNode, string>();
  const usedIds = new Map<string, number>();

  const walk = (node: ITiptapNode) => {
    if (node.type === 'heading') {
      const level = node.attrs?.level || 2;
      if (level === 2 || level === 3) {
        const text = getTiptapNodeText(node);
        if (text) {
          const base = slugifyHeading(text);
          const count = usedIds.get(base) || 0;
          usedIds.set(base, count + 1);
          const id = count === 0 ? base : `${base}-${count + 1}`;
          headings.push({ id, text, level });
          headingIds.set(node, id);
        }
      }
    }
    if (node.content) {
      node.content.forEach(walk);
    }
  };

  walk(doc);
  return { headings, headingIds };
}

// Generate Dynamic Next.js Metadata for SEO
export async function generateMetadata({
  params,
}: PublicBlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchPublicBlog(slug);

  if (!blog) {
    return {
      title: 'Publication Not Found | Prajha Group',
      description: 'The requested corporate publication could not be found.',
    };
  }

  const title =
    blog.metaTitle || blog.seo?.title || `${blog.title} | Prajha Group`;
  const description =
    blog.metaDesc ||
    blog.seo?.description ||
    blog.excerpt ||
    `Read ${blog.title} published by Prajha Group.`;
  const rawImage =
    blog.seo?.ogImage ||
    blog.images ||
    extractImageUrl(blog.mainImage) ||
    extractImageUrl(blog.coverImage) ||
    extractImageUrl(blog.featuredImage);
  const image = resolveAssetUrl(rawImage);

  return {
    title,
    description,
    keywords: blog.seo?.keywords || blog.tags || [],
    alternates: {
      canonical:
        blog.seo?.canonicalUrl ||
        `https://www.prajhagroup.com/blogs/${blog.slug}/`,
    },
    openGraph: {
      title: blog.seo?.ogTitle || title,
      description: blog.seo?.ogDescription || description,
      url: `https://www.prajhagroup.com/blogs/${blog.slug}/`,
      siteName: 'Prajha Group',
      images: image ? [{ url: image }] : [],
      type: 'article',
      publishedTime: blog.publishedAt || blog.createdAt,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function PublicBlogDetailPage({
  params,
}: PublicBlogDetailProps) {
  const { slug } = await params;
  const blog = await fetchPublicBlog(slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = await fetchRelatedBlogs(blog.slug, blog.category);

  const canonicalUrl =
    blog.seo?.canonicalUrl ||
    `https://www.prajhagroup.com/blogs/${blog.slug}/`;
  const articleImage = getBlogCoverImage(blog);
  const readingMinutes = estimateReadingTime(blog.content);
  const publishedDate = formatDate(blog.publishedAt || blog.createdAt);

  // Parse content & extract Table of Contents headings
  const normalizedContent =
    typeof blog.content === 'string'
      ? parseBlogContent(blog.content)
      : blog.content;

  let enhancedHtml: string | null = null;
  let tocHeadings: TocHeading[] = [];
  let tiptapHeadingIds = new Map<ITiptapNode, string>();

  if (typeof normalizedContent === 'string') {
    const result = enhanceHtmlContent(normalizedContent);
    enhancedHtml = result.html;
    tocHeadings = result.headings;
  } else if (normalizedContent && typeof normalizedContent === 'object') {
    const result = collectTiptapHeadings(normalizedContent as ITiptapNode);
    tocHeadings = result.headings;
    tiptapHeadingIds = result.headingIds;
  }

  // Google FAQ Structured Data Schema
  const faqSchema =
    blog.faqs && blog.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: blog.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  // Google Article Structured Data Schema
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description:
      blog.excerpt || blog.metaDesc || blog.seo?.description || blog.title,
    image: articleImage ? [articleImage] : undefined,
    datePublished: blog.publishedAt || blog.createdAt,
    dateModified: blog.updatedAt || blog.publishedAt || blog.createdAt,
    author: {
      '@type': 'Organization',
      name: blog.author?.name || 'Prajha Group',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Prajha Group',
      url: 'https://www.prajhagroup.com/',
    },
    mainEntityOfPage: canonicalUrl,
  };

  // Render Tiptap JSON nodes into clean semantic React elements styled by `.blog-content`
  const renderTiptapNode = (
    rawNode: BlogContentValue,
    index: number
  ): React.ReactNode => {
    if (!rawNode || typeof rawNode === 'string') return null;

    const node = rawNode as ITiptapNode;

    if (node.type === 'text') {
      let textContent: React.ReactNode = node.text;

      if (node.marks) {
        node.marks.forEach((mark: ITiptapMark, markIndex: number) => {
          const key = `${index}-${markIndex}`;
          if (mark.type === 'bold')
            textContent = <strong key={key}>{textContent}</strong>;
          if (mark.type === 'italic')
            textContent = <em key={key}>{textContent}</em>;
          if (mark.type === 'underline')
            textContent = <u key={key}>{textContent}</u>;
          if (mark.type === 'strike')
            textContent = <s key={key}>{textContent}</s>;
          if (mark.type === 'code')
            textContent = <code key={key}>{textContent}</code>;
          if (mark.type === 'highlight')
            textContent = (
              <mark key={key} className="bg-amber-200/80 px-1 rounded">
                {textContent}
              </mark>
            );
          if (mark.type === 'link') {
            textContent = (
              <a
                key={key}
                href={mark.attrs?.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {textContent}
              </a>
            );
          }
        });
      }
      return textContent;
    }

    const children = node.content
      ? node.content.map((child: ITiptapNode, i: number) =>
          renderTiptapNode(child, i)
        )
      : null;
    const alignClass = node.attrs?.textAlign
      ? `text-${node.attrs.textAlign}`
      : '';

    switch (node.type) {
      case 'doc':
        return <div key={index}>{children}</div>;
      case 'heading': {
        const level = node.attrs?.level || 2;
        const headingId = tiptapHeadingIds.get(node);
        if (level === 1)
          return (
            <h1 key={index} id={headingId} className={alignClass || undefined}>
              {children}
            </h1>
          );
        if (level === 2)
          return (
            <h2 key={index} id={headingId} className={alignClass || undefined}>
              {children}
            </h2>
          );
        if (level === 3)
          return (
            <h3 key={index} id={headingId} className={alignClass || undefined}>
              {children}
            </h3>
          );
        return (
          <h4 key={index} id={headingId} className={alignClass || undefined}>
            {children}
          </h4>
        );
      }
      case 'paragraph':
        return (
          <p key={index} className={alignClass || undefined}>
            {children}
          </p>
        );
      case 'bulletList':
        return <ul key={index}>{children}</ul>;
      case 'orderedList':
        return <ol key={index}>{children}</ol>;
      case 'listItem':
        return <li key={index}>{children}</li>;
      case 'taskList':
        return (
          <ul key={index} className="!list-none !pl-0 space-y-2.5 my-5">
            {children}
          </ul>
        );
      case 'taskItem':
        return (
          <li
            key={index}
            className="flex items-start gap-2.5 text-slate-700 font-medium"
          >
            <input
              type="checkbox"
              checked={Boolean(node.attrs?.checked)}
              readOnly
              className="mt-1.5 rounded accent-[#166534] w-4 h-4 shrink-0"
            />
            <span>{children}</span>
          </li>
        );
      case 'blockquote':
        return <blockquote key={index}>{children}</blockquote>;
      case 'codeBlock':
        return (
          <pre key={index}>
            <code>{children}</code>
          </pre>
        );
      case 'horizontalRule':
        return <hr key={index} />;
      case 'image':
        return (
          <img
            key={index}
            src={resolveAssetUrl(node.attrs?.src) || node.attrs?.src}
            alt={node.attrs?.alt || ''}
            loading="lazy"
          />
        );
      case 'table': {
        const rows = node.content || [];
        const firstRow = rows[0];
        const hasHeaderRow =
          firstRow?.type === 'tableRow' &&
          Array.isArray(firstRow.content) &&
          firstRow.content.length > 0 &&
          firstRow.content.every((cell) => cell.type === 'tableHeader');

        return (
          <div key={index} className="blog-table-wrap">
            <table>
              {hasHeaderRow ? (
                <>
                  <thead>{renderTiptapNode(firstRow, 0)}</thead>
                  <tbody>
                    {rows
                      .slice(1)
                      .map((row, rIdx) => renderTiptapNode(row, rIdx + 1))}
                  </tbody>
                </>
              ) : (
                <tbody>{children}</tbody>
              )}
            </table>
          </div>
        );
      }
      case 'tableRow':
        return <tr key={index}>{children}</tr>;
      case 'tableHeader':
        return <th key={index}>{children}</th>;
      case 'tableCell':
        return <td key={index}>{children}</td>;
      default:
        return <div key={index}>{children}</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col text-slate-900 font-sans pb-20">
      <ReadingProgressBar />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Editorial Hero Header Band */}
      <section className="relative bg-gradient-to-b from-[#eff6f2] via-[#f7faf8] to-[#f8fafc] border-b border-slate-200/80 overflow-hidden">
        {/* Subtle decorative background accents */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 -mr-24 -mt-24 w-[440px] h-[440px] rounded-full bg-emerald-500/8 blur-[100px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 -ml-24 -mb-24 w-[380px] h-[380px] rounded-full bg-[#f37924]/7 blur-[100px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-35 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(22, 101, 52, 0.08) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-10 sm:pb-12">
          {/* Top Navigation Row: Breadcrumb & Back Link */}
          <div className="flex items-center justify-between gap-4 flex-wrap mb-7">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 flex-wrap"
            >
              <Link
                href="/"
                className="hover:text-[#166534] transition-colors"
              >
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <Link
                href="/blogs/"
                className="hover:text-[#166534] transition-colors"
              >
                Blogs
              </Link>
              {blog.category && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="text-[#166534] font-bold">
                    {blog.category}
                  </span>
                </>
              )}
            </nav>

            <Link
              href="/blogs/"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#166534] hover:text-[#f37924] transition-colors bg-white px-3.5 py-2 rounded-xl border border-slate-200/90 shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Articles
            </Link>
          </div>

          {/* Hero Text Content */}
          <div className="max-w-4xl space-y-5">
            <div className="flex items-center gap-3 text-xs font-bold text-slate-600 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#166534] text-white rounded-full font-extrabold uppercase tracking-wider text-[11px] shadow-2xs">
                <Sparkles className="w-3 h-3 text-amber-300" />
                {blog.category || 'Real Estate & Construction'}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/90 border border-slate-200/80 rounded-full text-slate-700">
                <Clock className="w-3.5 h-3.5 text-[#f37924]" />
                {readingMinutes} min read
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/90 border border-slate-200/80 rounded-full text-slate-700">
                <Calendar className="w-3.5 h-3.5 text-[#166534]" />
                {publishedDate}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.18] font-playfair">
              {blog.title}
            </h1>

            {blog.excerpt && (
              <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed border-l-4 border-[#f37924] pl-4 py-0.5">
                {blog.excerpt}
              </p>
            )}
          </div>

          {/* Author & Share Meta Bar */}
          <div className="mt-7 pt-5 border-t border-slate-200/80 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0f3d26] via-[#166534] to-[#f37924] text-white flex items-center justify-center font-black text-sm shadow-sm shrink-0">
                {blog.author?.name ? blog.author.name[0].toUpperCase() : 'P'}
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900 leading-tight">
                  {blog.author?.name || 'Prajha Editorial Team'}
                </p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Prajha Group • Construction &amp; Real Estate Insights, Chennai
                </p>
              </div>
            </div>

            <BlogShareActions title={blog.title} url={canonicalUrl} />
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Primary Article Column */}
          <div className="lg:col-span-8 space-y-8 min-w-0">
            {/* Cover Image */}
            {articleImage && (
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-sm">
                <div className="relative max-h-[520px] overflow-hidden bg-slate-100">
                  <img
                    src={articleImage}
                    alt={blog.title}
                    className="w-full h-full max-h-[520px] object-cover"
                  />
                </div>
              </figure>
            )}

            {/* Mobile Table of Contents */}
            <BlogTableOfContents headings={tocHeadings} variant="mobile" />

            {/* Rich Article Body Card */}
            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-6 sm:p-10 lg:p-12 overflow-hidden">
              {enhancedHtml !== null ? (
                <div
                  className="blog-content"
                  dangerouslySetInnerHTML={{ __html: enhancedHtml }}
                />
              ) : (
                <div className="blog-content">
                  {renderTiptapNode(normalizedContent, 0)}
                </div>
              )}

              {/* Bottom Divider + Tags & Share Strip */}
              <div className="mt-10 pt-7 border-t border-slate-200/80 space-y-5">
                {blog.tags && blog.tags.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-500 uppercase tracking-wider mr-1">
                      <Tag className="w-3.5 h-3.5 text-[#166534]" /> Topics:
                    </span>
                    {blog.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-emerald-50/80 border border-emerald-200/80 text-[#14532d] rounded-full text-xs font-bold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between flex-wrap gap-3 pt-2">
                  <p className="text-xs font-bold text-slate-500">
                    Found this guide helpful? Share it with colleagues or landowners.
                  </p>
                  <BlogShareActions
                    title={blog.title}
                    url={canonicalUrl}
                    compact
                  />
                </div>
              </div>
            </article>

            {/* About the Publisher Card */}
            <section className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0f3d26] to-[#166534] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Building2 className="w-7 h-7 text-amber-300" />
              </div>
              <div className="flex-1 space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#f37924]">
                  Published by Prajha Group
                </p>
                <h2 className="text-lg font-black text-slate-900 font-playfair">
                  17+ Years of Construction &amp; Real Estate Excellence in Chennai
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our civil engineers, planners, and joint-venture specialists publish practical guides on CMDA/DTCP approvals, FSI norms, turnkey construction, and property investments across Tamil Nadu.
                </p>
              </div>
              <Link
                href="/about-us/"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 text-[#166534] hover:bg-[#166534] hover:text-white border border-emerald-200 text-xs font-extrabold transition-all shrink-0"
              >
                About Us <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </section>

            {/* FAQ Accordion Section */}
            {blog.faqs && blog.faqs.length > 0 && (
              <BlogFaqAccordion faqs={blog.faqs} />
            )}
          </div>

          {/* Sticky Right Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Desktop Table of Contents */}
            <BlogTableOfContents headings={tocHeadings} variant="desktop" />

            {/* Consultation CTA Card */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c2419] via-[#103c2a] to-[#165532] text-white p-6 sm:p-7 shadow-md border border-[#166534]/50">
              <div
                aria-hidden="true"
                className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#f37924]/20 blur-2xl pointer-events-none"
              />
              <div className="relative z-10 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" /> Free Expert Consultation
                </span>
                <h2 className="text-xl font-black leading-snug font-playfair text-white">
                  Planning Construction or a Joint Venture in Chennai?
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                  Get accurate FSI calculations, CMDA/DTCP approval guidance, and transparent turnkey BOQ estimates from Prajha Group&apos;s engineering team.
                </p>
                <div className="flex flex-col gap-2.5 pt-1">
                  <Link
                    href="/contact-us/"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#f37924] hover:bg-[#e06814] text-white text-xs font-extrabold uppercase tracking-wider shadow-sm transition-all"
                  >
                    Book Free Consultation <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="tel:+919500120231"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-all"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-amber-300" /> +91 95001 20231
                  </a>
                </div>
              </div>
            </div>

            {/* Related Articles Card */}
            {relatedBlogs.length > 0 && (
              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#f37924]">
                      Continue Reading
                    </p>
                    <h2 className="text-base font-black text-slate-900 font-playfair">
                      Related Articles
                    </h2>
                  </div>
                  <Link
                    href="/blogs/"
                    className="text-xs font-bold text-[#166534] hover:text-[#f37924] transition-colors"
                  >
                    View all
                  </Link>
                </div>

                <div className="space-y-4">
                  {relatedBlogs.map((item) => {
                    const thumb = getBlogCoverImage(item);
                    return (
                      <Link
                        key={item._id || item.slug}
                        href={`/blogs/${item.slug}/`}
                        className="group flex items-start gap-3.5 p-2 -mx-2 rounded-2xl hover:bg-emerald-50/50 transition-colors"
                      >
                        {thumb && (
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 shrink-0">
                            <img
                              src={thumb}
                              alt={item.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1 space-y-1">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#166534]">
                            {item.category || 'Insights'}
                          </span>
                          <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#166534] transition-colors leading-snug line-clamp-2 font-sans">
                            {item.title}
                          </h3>
                          <p className="text-[11px] text-slate-400 font-medium">
                            {formatDate(item.publishedAt || item.createdAt)}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
