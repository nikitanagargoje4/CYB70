import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useInView } from "react-intersection-observer";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ResourcesHero from "@/components/ResourcesHero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, FileText, Calendar, Clock, ArrowRight, ExternalLink, Loader2 } from "lucide-react";

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [resourcesRef, resourcesInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch blog posts from database
  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        const response = await fetch('/api/public-blogs.php');
        const data = await response.json();
        
        console.log('Fetched blog data:', data);
        
        if (data.success && data.data) {
          // Transform database posts to match the existing format
          const transformedPosts = data.data.map((post: any) => ({
            id: post.id.toString(),
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            author: post.author || "Cybaem Tech",
            date: new Date(post.created_at).toLocaleDateString('en-US', { 
              month: 'long', 
              day: 'numeric', 
              year: 'numeric' 
            }),
            readTime: Math.ceil((post.content?.split(' ').length || 100) / 200) + " min read",
            image: post.featured_image || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
            category: post.type || "Blog",
            tags: [], // You can add tags from database if available
            featured: false
          }));
          
          console.log('Transformed posts:', transformedPosts);
          setBlogPosts(transformedPosts);
        }
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        setBlogPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  // Sample case studies data
  const caseStudies = [
    {
      id: 1,
      blogId: 7,
      title: "Global Bank Digital Transformation",
      excerpt: "How we helped a leading bank migrate 500+ applications to cloud with zero downtime",
      category: "Case Study",
      industry: "Finance",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      readTime: "12 min read",
      date: "March 2024",
      tags: ["Cloud Migration", "Finance", "Digital Transformation"]
    },
    {
      id: 2,
      blogId: 8,
      title: "Healthcare Data Security Implementation",
      excerpt: "Implementing HIPAA-compliant cybersecurity infrastructure for a major healthcare provider",
      category: "Case Study",
      industry: "Healthcare",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
      readTime: "10 min read",
      date: "February 2024",
      tags: ["Cybersecurity", "Healthcare", "Compliance"]
    },
    {
      id: 3,
      blogId: 9,
      title: "E-commerce Platform Scaling Success",
      excerpt: "Scaling infrastructure to handle 10x traffic during peak season with AI-powered optimization",
      category: "Case Study",
      industry: "E-commerce",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
      readTime: "8 min read",
      date: "January 2024",
      tags: ["DevOps", "AI", "E-commerce"]
    }
  ];

  // Sample ePaper data
  const ePapers = [
    {
      id: 1,
      title: "Cloud Migration Strategy Guide 2024",
      excerpt: "Comprehensive guide to planning and executing successful cloud migrations",
      category: "ePaper",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
      pages: "45 pages",
      date: "April 2024",
      downloadUrl: "/epapers/cloud-migration-strategy-2024.pdf",
      tags: ["Cloud", "Strategy", "Guide"]
    },
    {
      id: 2,
      title: "Cybersecurity Best Practices 2024",
      excerpt: "Essential security practices for modern enterprises in the digital age",
      category: "ePaper",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
      pages: "38 pages",
      date: "March 2024",
      downloadUrl: "/epapers/cybersecurity-best-practices-2024.pdf",
      tags: ["Security", "Best Practices", "Enterprise"]
    },
    {
      id: 3,
      title: "AI Implementation Roadmap",
      excerpt: "Step-by-step guide to implementing AI solutions in your organization",
      category: "ePaper",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
      pages: "52 pages",
      date: "February 2024",
      downloadUrl: "/epapers/ai-implementation-roadmap-2024.pdf",
      tags: ["AI", "Implementation", "Roadmap"]
    }
  ];

  // Handle ePaper download
  const handleDownloadEPaper = (ePaper: any) => {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = ePaper.downloadUrl;
    link.download = `${ePaper.title.replace(/\s+/g, '-').toLowerCase()}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Combine all resources
  const allResources = [
    ...blogPosts.map(post => ({ ...post, category: "Blog" })),
    ...caseStudies,
    ...ePapers
  ];

  // Filter resources
  const filteredResources = useMemo(() => {
    return allResources.filter(resource => {
      const matchesSearch = 
        resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (resource.tags && resource.tags.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase())));
      
      const matchesType = selectedType === "All" || resource.category === selectedType;
      
      return matchesSearch && matchesType;
    });
  }, [searchTerm, selectedType, blogPosts]);

  return (
    <div className="min-h-screen bg-black">
      <Helmet>
        <title>Resources - Blogs, Case Studies & ePapers | Cybaem Tech</title>
        <meta
          name="description"
          content="Explore Cybaem Tech's resource library featuring insightful blogs, detailed case studies, and comprehensive ePapers on cloud solutions, cybersecurity, AI, and digital transformation."
        />
        <link rel="canonical" href="https://www.cybaemtech.com/resources" />
      </Helmet>

      <Header />

      <ResourcesHero 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
      />

      {/* Resources Grid */}
      <section
        ref={resourcesRef}
        className={`py-16 md:py-20 transition-all duration-1000 ${
          resourcesInView ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Results Count */}
            <div className="mb-8 text-gray-300">
              <p className="text-lg">
                Showing <span className="text-cyan-400 font-semibold">{filteredResources.length}</span> {selectedType === "All" ? "resources" : selectedType.toLowerCase() + "s"}
              </p>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
              </div>
            )}

            {/* Resources Grid */}
            {!loading && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResources.map((resource, index) => (
                <Card
                  key={`${resource.category}-${resource.id}`}
                  className={`bg-gray-800/50 border-gray-700 hover:border-cyan-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 group overflow-hidden ${
                    resourcesInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={resource.image}
                      alt={resource.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge className={`${
                        resource.category === "Blog" ? "bg-blue-600" :
                        resource.category === "Case Study" ? "bg-cyan-600" :
                        "bg-teal-600"
                      } text-white`}>
                        {resource.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {resource.date}
                      </span>
                      {'readTime' in resource && resource.readTime && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {resource.readTime}
                        </span>
                      )}
                      {'pages' in resource && resource.pages && (
                        <span className="flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          {resource.pages}
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-cyan-400 transition-colors">
                      {resource.title}
                    </h3>
                    
                    <p className="text-gray-400 mb-4 line-clamp-2">
                      {resource.excerpt}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {resource.tags && resource.tags.slice(0, 3).map((tag: string) => (
                        <span key={tag} className="bg-gray-700/50 text-gray-300 text-xs px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {resource.category === "Blog" ? (
                      <Link
                        to={`/blog/${resource.id}`}
                        className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    ) : resource.category === "ePaper" ? (
                      null
                    ) : (
                      <Button
                        asChild
                        className="w-full bg-blue-700 text-white hover:bg-blue-800 transition-colors"
                      >
                        <Link to={`/blog/${'blogId' in resource ? resource.blogId : resource.id}`}>
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Case Study
                        </Link>
                      </Button>
                    )}
                  </CardContent>
                </Card>
                ))}
              </div>
            )}

            {/* No Results */}
            {!loading && filteredResources.length === 0 && (
              <div className="text-center py-16">
                <div className="max-w-md mx-auto">
                  <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg mb-4">
                    No resources found matching your criteria.
                  </p>
                  <Button
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedType("All");
                    }}
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Need Expert Guidance?
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Let's discuss how our solutions can help transform your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8"
            >
              <Link to="/contact">Get Free Consultation</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-white/10 border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 backdrop-blur-sm"
            >
              <Link to="/about">Learn About Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Resources;
