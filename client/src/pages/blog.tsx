import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Calendar, User, Tag, ArrowRight } from "lucide-react";
import { useEffect } from "react";

export default function Blog() {
  useEffect(() => {
    document.title = "Blog - Arbor Eden Community News & Sustainable Living Tips | Costa Rica";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Read the latest news from Arbor Eden permaculture community, sustainable living tips, permaculture insights, and updates from our Costa Rica cloud forest community.");
    }
  }, []);

  const scrollToContact = () => {
    window.location.href = "/#contact";
  };

  const featuredPost = {
    title: "Phase One Development Progress: 21 Quintas Taking Shape",
    excerpt: "We're excited to share the latest updates on our Phase One development as we approach completion of infrastructure for our first 21 quintas. See the progress and what's coming next.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    date: "March 15, 2024",
    author: "Dan Halsey",
    category: "Community Development",
    readTime: "5 min read"
  };

  const blogPosts = [
    {
      title: "Permaculture Principles in Practice: Our Food Forest Design",
      excerpt: "Learn how we're implementing Dan Halsey's permaculture design to create productive food forests that work with natural ecosystems.",
      image: "https://images.unsplash.com/photo-1586592707227-0928ed1a3d5c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      date: "March 8, 2024",
      author: "Community Team",
      category: "Permaculture",
      readTime: "7 min read"
    },
    {
      title: "Cloud Forest Conservation: Our Environmental Impact",
      excerpt: "Discover how Arbor Eden is contributing to cloud forest conservation while creating sustainable living spaces.",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      date: "February 28, 2024",
      author: "Environmental Team",
      category: "Conservation",
      readTime: "6 min read"
    },
    {
      title: "Sustainable Energy Solutions: Solar and Beyond",
      excerpt: "Explore the renewable energy systems we're implementing to achieve complete energy independence.",
      image: "https://images.unsplash.com/photo-1616084427659-6c62e0ca3c33?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      date: "February 20, 2024",
      author: "Sustainability Team",
      category: "Energy",
      readTime: "8 min read"
    },
    {
      title: "Living in the Monteverde Region: A Local's Guide",
      excerpt: "Everything you need to know about daily life in Costa Rica's famous cloud forest region.",
      image: "https://images.unsplash.com/photo-1571104508999-893933ded431?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      date: "February 12, 2024",
      author: "Local Residents",
      category: "Lifestyle",
      readTime: "10 min read"
    },
    {
      title: "Water Management in Permaculture Design",
      excerpt: "How we capture, store, and use water sustainably throughout the Arbor Eden community.",
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      date: "February 5, 2024",
      author: "Water Systems Team",
      category: "Sustainability",
      readTime: "6 min read"
    },
    {
      title: "Building Community: Our Social Architecture",
      excerpt: "Creating meaningful connections and collaborative systems within our sustainable community.",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      date: "January 28, 2024",
      author: "Community Team",
      category: "Community",
      readTime: "5 min read"
    }
  ];

  const categories = [
    "All Posts",
    "Community Development", 
    "Permaculture",
    "Conservation",
    "Energy",
    "Lifestyle",
    "Sustainability"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-6" data-testid="blog-hero-title">
              Community Blog
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="blog-hero-subtitle">
              Stories, insights, and updates from our sustainable living journey at Arbor Eden
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-foreground mb-4" data-testid="featured-section-title">
              Featured Article
            </h2>
          </div>
          
          <div className="bg-muted rounded-2xl overflow-hidden shadow-lg" data-testid="featured-post">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-auto">
                <img 
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                  data-testid="featured-post-image"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium" data-testid="featured-post-category">
                    {featuredPost.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h3 className="text-3xl font-serif font-bold text-foreground mb-4" data-testid="featured-post-title">
                  {featuredPost.title}
                </h3>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="featured-post-excerpt">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-muted-foreground">
                  <div className="flex items-center" data-testid="featured-post-date">
                    <Calendar className="h-4 w-4 mr-2" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center" data-testid="featured-post-author">
                    <User className="h-4 w-4 mr-2" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center" data-testid="featured-post-read-time">
                    <Tag className="h-4 w-4 mr-2" />
                    {featuredPost.readTime}
                  </div>
                </div>
                
                <Button 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 w-fit"
                  data-testid="featured-post-read-more"
                >
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Categories */}
      <section className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  index === 0 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-card text-muted-foreground hover:bg-primary/10 hover:text-primary'
                }`}
                data-testid={`category-filter-${index}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6" data-testid="recent-posts-title">
              Recent Articles
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="recent-posts-subtitle">
              Stay updated with the latest news, tips, and insights from our sustainable living community
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article 
                key={index}
                className="bg-muted rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                data-testid={`blog-post-${index}`}
              >
                <div className="relative h-48">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    data-testid={`blog-post-image-${index}`}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium" data-testid={`blog-post-category-${index}`}>
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3 line-clamp-2" data-testid={`blog-post-title-${index}`}>
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3" data-testid={`blog-post-excerpt-${index}`}>
                    {post.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-muted-foreground">
                    <div className="flex items-center" data-testid={`blog-post-date-${index}`}>
                      <Calendar className="h-3 w-3 mr-1" />
                      {post.date}
                    </div>
                    <div className="flex items-center" data-testid={`blog-post-author-${index}`}>
                      <User className="h-3 w-3 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center" data-testid={`blog-post-read-time-${index}`}>
                      <Tag className="h-3 w-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    data-testid={`blog-post-read-more-${index}`}
                  >
                    Read Article
                    <ArrowRight className="ml-2 h-3 w-3" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="newsletter-title">
            Stay Connected
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90" data-testid="newsletter-description">
            Don't miss our latest updates on community development, sustainable living tips, and exclusive insights from Arbor Eden. Join our mailing list today.
          </p>
          <Button 
            onClick={scrollToContact}
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-4"
            data-testid="button-newsletter-signup"
          >
            Subscribe to Updates
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}