import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  ExternalLink,
  Bell,
  Share2,
  Ticket
} from 'lucide-react';

interface EventDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: {
    id: string;
    name: string;
    image: string;
    date: string;
    location: string;
    description: string;
  } | null;
}

export const EventDetailsModal: React.FC<EventDetailsModalProps> = ({
  isOpen,
  onClose,
  event
}) => {
  if (!event) return null;

  const eventDate = new Date(event.date);
  const isUpcoming = eventDate > new Date();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Event Details
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Event Image */}
          <AspectRatio ratio={16/6}>
            <img 
              src={event.image} 
              alt={event.name} 
              className="object-cover w-full h-full rounded-lg" 
            />
          </AspectRatio>
          
          {/* Event Information */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">{event.name}</h3>
                <Badge 
                  variant={isUpcoming ? "default" : "secondary"} 
                  className={isUpcoming ? "bg-green-500" : ""}
                >
                  {isUpcoming ? "Upcoming" : "Past Event"}
                </Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <div>
                  <div className="text-sm text-gray-600">Date</div>
                  <div className="font-medium">{eventDate.toLocaleDateString()}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <div>
                  <div className="text-sm text-gray-600">Time</div>
                  <div className="font-medium">9:00 AM - 6:00 PM</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-500" />
                <div>
                  <div className="text-sm text-gray-600">Location</div>
                  <div className="font-medium">{event.location}</div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Description</h4>
              <p className="text-gray-600 leading-relaxed">{event.description}</p>
            </div>
          </div>
          
          {/* Event Stats */}
          <div className="border rounded-lg p-4 bg-gray-50">
            <h4 className="font-semibold mb-3">Event Statistics</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">2.5K</div>
                <div className="text-sm text-gray-600">Expected Attendees</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">150+</div>
                <div className="text-sm text-gray-600">Exhibitors</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">25</div>
                <div className="text-sm text-gray-600">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">50+</div>
                <div className="text-sm text-gray-600">Speakers</div>
              </div>
            </div>
          </div>
          
          {/* Featured Products */}
          <div>
            <h4 className="font-semibold mb-3">Featured Products at this Event</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg"></div>
                <div>
                  <div className="font-medium">Diamond Wedding Band</div>
                  <div className="text-sm text-gray-600">Main Showcase</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-lg"></div>
                <div>
                  <div className="font-medium">Premium Gift Collection</div>
                  <div className="text-sm text-gray-600">Special Exhibition</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            {isUpcoming ? (
              <>
                <Button className="flex-1">
                  <Ticket className="w-4 h-4 mr-2" />
                  Get Tickets
                </Button>
                <Button variant="outline">
                  <Bell className="w-4 h-4 mr-2" />
                  Set Reminder
                </Button>
              </>
            ) : (
              <Button variant="outline" className="flex-1">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Gallery
              </Button>
            )}
            <Button variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              Share Event
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};