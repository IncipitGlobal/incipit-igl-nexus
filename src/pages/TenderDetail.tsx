
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Tag, Star, Calendar, MessageSquare, Download, Bookmark, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

// Mock opportunity data (in a real app, this would come from an API)
const MOCK_OPPORTUNITY = {
  id: "1",
  title: "Automotive Heritage Museum Collection",
  type: "co-branding",
  category: "automotive",
  country: "it",
  countryName: "Italy",
  prize: "25k-100k",
  prizeDisplay: "25,000 - 100,000 IGL",
  organization: "Turin Motor Heritage",
  organizationLogo: "https://images.unsplash.com/photo-1557053815-9f79f70c7980?q=80&w=200",
  deadline: "2025-06-30",
  deadlineDisplay: "June 30, 2025",
  image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1200",
  gallery: [
    "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=800",
    "https://images.unsplash.com/photo-1607215895466-9293315fa205?q=80&w=800",
    "https://images.unsplash.com/photo-1552134404-3f660b0e2dc4?q=80&w=800"
  ],
  featured: true,
  verified: true,
  description: "The Turin Motor Heritage Museum is seeking partners to co-brand a limited edition collection inspired by classic automotive designs from the 1960s. This opportunity allows brands to leverage iconic automotive heritage through products, apparel, accessories, or digital content.",
  longDescription: "This collaboration presents an exceptional opportunity for brands in various sectors to tap into the rich heritage of Italian automotive design excellence. The Turin Motor Heritage Museum houses one of Europe's finest collections of vintage and concept cars, with particularly strong representation from the golden era of Italian automotive design in the 1960s.\n\nSelected partners will gain access to exclusive design archives, engineering blueprints, and historical marketing materials that have never been publicly released. Our curatorial team will work closely with your designers to develop authentic products that honor the aesthetic and innovation legacy of these iconic vehicles.\n\nProducts may range from high-end fashion accessories and apparel to home decor items, digital collectibles, or limited edition collaborative products. All merchandise will be co-branded and feature special edition packaging highlighting both the museum and partner brand.\n\nIn addition to product development rights, partners will also receive:\n- Exhibition space in the museum's seasonal showcase\n- Promotion across the museum's international marketing channels\n- Participation in the annual Automotive Heritage Festival\n- Rights to use select archival imagery in marketing materials",
  requirements: "- Demonstrated experience in product development and manufacturing\n- Strong brand identity that complements automotive heritage\n- Marketing capabilities to reach relevant audiences\n- Commitment to quality and authentic representation of automotive history\n- Financial capacity to invest in product development and production",
  benefits: "- Access to exclusive automotive design archives\n- Co-branding with a prestigious automotive heritage institution\n- International exposure through museum marketing channels\n- Revenue sharing from product sales\n- Participation in exclusive industry events",
  comments: [
    {
      id: "c1",
      user: "Elena Rossi",
      date: "2025-05-10",
      text: "This is an amazing opportunity! Will the partner also get access to the museum's network of collectors?"
    },
    {
      id: "c2",
      user: "Michael Chen",
      date: "2025-05-08",
      text: "Are there any specific industries you're targeting for this collaboration, or is it open to all sectors?"
    }
  ],
  participants: 7,
  views: 245
};

const TenderDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [showParticipationForm, setShowParticipationForm] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [bookmarked, setBookmarked] = useState(false);
  const { toast } = useToast();
  
  // In a real app, we would fetch the opportunity data based on ID
  const opportunity = MOCK_OPPORTUNITY;

  const handleParticipate = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, submit the form data to the backend
    setShowParticipationForm(false);
    toast({
      title: "Participation submitted",
      description: "Your application has been received. We'll be in touch soon.",
    });
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      // In a real app, submit the comment to the backend
      toast({
        title: "Comment posted",
        description: "Your comment has been added to the discussion.",
      });
      setCommentText("");
    }
  };

  const toggleBookmark = () => {
    setBookmarked(!bookmarked);
    toast({
      title: bookmarked ? "Removed from bookmarks" : "Added to bookmarks",
      description: bookmarked 
        ? "This opportunity has been removed from your bookmarks." 
        : "This opportunity has been added to your bookmarks for later.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero section with image */}
        <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
          <img 
            src={opportunity.image} 
            alt={opportunity.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div className="container mx-auto px-4 pb-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Tag size={18} />
                    <Badge className="bg-white/20 hover:bg-white/30">{opportunity.type === "co-branding" ? "Co-branding" : opportunity.type}</Badge>
                    {opportunity.verified && (
                      <Badge className="bg-igl-blue text-white">
                        <Check size={14} className="mr-1" /> Verified
                      </Badge>
                    )}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold">{opportunity.title}</h1>
                  <p className="text-white/80 mt-2">By {opportunity.organization}</p>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    onClick={() => setShowParticipationForm(true)} 
                    className="btn-primary"
                  >
                    Apply for Partnership
                  </Button>
                  <Button variant="outline" onClick={toggleBookmark} className="btn-secondary !p-2">
                    {bookmarked ? <Bookmark fill="white" /> : <Bookmark />}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main content */}
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content column */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold mb-4">About this Opportunity</h2>
                  <p className="text-gray-700">{opportunity.description}</p>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-xl font-semibold mb-4">Details</h3>
                  <div className="prose max-w-none text-gray-700 whitespace-pre-line">
                    {opportunity.longDescription}
                  </div>
                </div>
                
                <Separator />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Requirements</h3>
                    <div className="prose max-w-none text-gray-700 whitespace-pre-line">
                      {opportunity.requirements}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Benefits</h3>
                    <div className="prose max-w-none text-gray-700 whitespace-pre-line">
                      {opportunity.benefits}
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-xl font-semibold mb-4">Gallery</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {opportunity.gallery.map((image, index) => (
                      <div key={index} className="aspect-video rounded-lg overflow-hidden">
                        <img 
                          src={image} 
                          alt={`Gallery image ${index + 1}`} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Comments section */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center gap-2 mb-6">
                  <MessageSquare size={20} className="text-igl-purple" />
                  <h3 className="text-xl font-semibold">Discussion</h3>
                </div>
                
                <div className="space-y-4 mb-6">
                  {opportunity.comments.map(comment => (
                    <div key={comment.id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">{comment.user}</span>
                        <span className="text-gray-500 text-sm">{new Date(comment.date).toLocaleDateString()}</span>
                      </div>
                      <p className="text-gray-700">{comment.text}</p>
                    </div>
                  ))}
                </div>
                
                <form onSubmit={handleComment} className="space-y-4">
                  <Textarea 
                    placeholder="Add your comment or question..." 
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    className="min-h-[100px]"
                  />
                  <Button type="submit" disabled={!commentText.trim()}>
                    Post Comment
                  </Button>
                </form>
              </div>
            </div>
            
            {/* Sidebar column */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <img 
                        src={opportunity.organizationLogo} 
                        alt={opportunity.organization} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-medium">{opportunity.organization}</h3>
                      <Link to="#" className="text-sm text-igl-purple">View profile</Link>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="grid grid-cols-2 gap-y-4">
                    <div>
                      <p className="text-sm text-gray-500">Country</p>
                      <p className="font-medium">{opportunity.countryName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Category</p>
                      <p className="font-medium">{opportunity.category === "automotive" ? "Automotive" : opportunity.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Prize Range</p>
                      <p className="font-medium">{opportunity.prizeDisplay}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Participants</p>
                      <p className="font-medium">{opportunity.participants}</p>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-orange-500">
                      <Calendar size={18} />
                      <span className="font-medium">Deadline</span>
                    </div>
                    <span>{opportunity.deadlineDisplay}</span>
                  </div>
                  
                  <Button 
                    onClick={() => setShowParticipationForm(true)} 
                    className="w-full bg-igl-purple hover:bg-igl-purple/90"
                  >
                    Apply Now
                  </Button>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" onClick={toggleBookmark} className="flex items-center justify-center gap-2">
                      {bookmarked ? <Bookmark fill="#9b87f5" /> : <Bookmark />}
                      <span>Bookmark</span>
                    </Button>
                    <Button variant="outline" className="flex items-center justify-center gap-2">
                      <Download size={18} />
                      <span>Download</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold">Similar Opportunities</h3>
                  
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
                        <img 
                          src="https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=200" 
                          alt="Digital Art NFT Competition" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <Link to="/co-creation/2" className="font-medium hover:text-igl-purple">Digital Art NFT Competition</Link>
                        <p className="text-sm text-gray-500">Global · Art & Design</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
                        <img 
                          src="https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=200" 
                          alt="Gaming Character Design Contest" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <Link to="/co-creation/5" className="font-medium hover:text-igl-purple">Gaming Character Design Contest</Link>
                        <p className="text-sm text-gray-500">Japan · Gaming</p>
                      </div>
                    </div>
                  </div>
                  
                  <Link to="/co-creation" className="text-sm text-igl-purple font-medium flex items-center justify-end">
                    View all opportunities
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        
        {/* Participation form modal */}
        {showParticipationForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">Apply for Partnership</h2>
                  <Button 
                    variant="ghost" 
                    onClick={() => setShowParticipationForm(false)}
                  >
                    ✕
                  </Button>
                </div>
                
                <form onSubmit={handleParticipate} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1">Full Name *</label>
                    <Input id="name" required />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">Email *</label>
                    <Input id="email" type="email" required />
                  </div>
                  
                  <div>
                    <label htmlFor="organization" className="block text-sm font-medium mb-1">Organization *</label>
                    <Input id="organization" required />
                  </div>
                  
                  <div>
                    <label htmlFor="website" className="block text-sm font-medium mb-1">Website</label>
                    <Input id="website" type="url" placeholder="https://" />
                  </div>
                  
                  <div>
                    <label htmlFor="proposal" className="block text-sm font-medium mb-1">Proposal *</label>
                    <Textarea 
                      id="proposal" 
                      placeholder="Describe your interest and how you envision the collaboration..." 
                      className="min-h-[150px]" 
                      required 
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="experience" className="block text-sm font-medium mb-1">Relevant Experience *</label>
                    <Textarea 
                      id="experience" 
                      placeholder="Describe your relevant experience and qualifications..." 
                      className="min-h-[100px]" 
                      required 
                    />
                  </div>
                  
                  <div className="flex justify-end gap-3 pt-4">
                    <Button type="button" variant="outline" onClick={() => setShowParticipationForm(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-igl-purple hover:bg-igl-purple/90">
                      Submit Application
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default TenderDetail;
