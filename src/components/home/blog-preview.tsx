import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const posts = [
  {
    slug: "express-entry-2026-changes",
    category: "Policy",
    title: "Express Entry 2026: Key Changes You Need to Know",
    date: "Mar 15, 2026",
    readTime: "5 min read",
    excerpt:
      "IRCC has announced significant updates to Express Entry draws and eligibility criteria for 2026.",
  },
  {
    slug: "study-permit-guide",
    category: "Guide",
    title: "The Complete Guide to Canadian Study Permits",
    date: "Mar 10, 2026",
    readTime: "8 min read",
    excerpt:
      "Everything international students need to know about applying for and maintaining a study permit in Canada.",
  },
  {
    slug: "family-sponsorship-processing-times",
    category: "News",
    title: "Family Sponsorship Processing Times: What to Expect",
    date: "Mar 5, 2026",
    readTime: "4 min read",
    excerpt:
      "An updated look at current processing times for spousal, parent, and dependent sponsorship applications.",
  },
];

export function BlogPreview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4">
            Latest Immigration Updates
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Stay informed with the latest news, guides, and policy changes
          </p>
        </div>

        {/* Post grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/resources/${post.slug}`}
              className="group bg-white border border-border-muted rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              {/* Image placeholder */}
              <div className="aspect-video bg-gradient-to-br from-navy/5 to-gold/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-navy/5 group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center">
                    <span className="text-navy/30 text-2xl font-heading">
                      G
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <Badge
                  variant="secondary"
                  className="bg-gold/10 text-gold border-0 font-medium text-xs mb-3"
                >
                  {post.category}
                </Badge>

                <h3 className="font-heading text-lg text-navy mb-2 group-hover:text-teal transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-xs text-text-secondary mb-3">
                  {post.date} · {post.readTime}
                </p>

                <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <span className="inline-flex items-center text-teal text-sm font-medium group-hover:text-teal-light transition-colors">
                  Read more
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View all link */}
        <div className="text-center mt-10">
          <Link
            href="/resources"
            className="inline-flex items-center text-navy font-medium hover:text-teal transition-colors group"
          >
            View All Articles
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
