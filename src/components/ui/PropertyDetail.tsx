import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Bed, Bath, Square, MapPin, Heart, Share2, Calendar, Car } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

interface PropertyDetailProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  property: {
    image: string;
    title: string;
    price: string;
    location: string;
    bedrooms: number;
    bathrooms: number;
    sqft: number;
    type: "Rent" | "Buy";
  } | null;
}

export function PropertyDetail({ open, onOpenChange, property }: PropertyDetailProps) {
  if (!property) return null;

  const features = [
    "Modern Kitchen",
    "Hardwood Floors",
    "Central Air Conditioning",
    "Walk-in Closets",
    "Granite Countertops",
    "Stainless Steel Appliances",
    "Private Balcony",
    "In-unit Laundry",
  ];

  const additionalImages = [
    "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=400",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=400",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=400",
    "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=400",
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] p-0">
        <ScrollArea className="h-[90vh]">
          <div className="relative h-[400px]">
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <Badge className="absolute top-4 left-4 bg-primary text-white">
              For {property.type}
            </Badge>
            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                size="icon"
                variant="secondary"
                className="bg-white/90 hover:bg-white"
              >
                <Share2 className="w-5 h-5" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                className="bg-white/90 hover:bg-white"
              >
                <Heart className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="p-8">
            <DialogHeader className="mb-6">
              <div className="flex items-start justify-between">
                <div>
                  <DialogTitle className="text-3xl mb-2">{property.title}</DialogTitle>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">{property.price}</p>
                  {property.type === "Rent" && (
                    <p className="text-sm text-muted-foreground">per month</p>
                  )}
                </div>
              </div>
            </DialogHeader>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <Bed className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Bedrooms</p>
                  <p className="font-semibold">{property.bedrooms}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <Bath className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Bathrooms</p>
                  <p className="font-semibold">{property.bathrooms}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <Square className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Square Feet</p>
                  <p className="font-semibold">{property.sqft.toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <Car className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Parking</p>
                  <p className="font-semibold">2 Spaces</p>
                </div>
              </div>
            </div>

            <Separator className="mb-8" />

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                This stunning {property.bedrooms}-bedroom property offers the perfect blend of
                luxury and comfort. Located in the heart of {property.location}, this residence
                features modern finishes, spacious rooms, and abundant natural light throughout.
                The open-concept living area is perfect for entertaining, while the private
                bedrooms provide a peaceful retreat. With premium amenities and a prime location,
                this property represents an exceptional opportunity for discerning buyers.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Property Features</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Additional Images</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {additionalImages.map((img, index) => (
                  <div key={index} className="aspect-video rounded-lg overflow-hidden">
                    <img
                      src={img}
                      alt={`Property view ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>

            <Separator className="mb-8" />

            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Listed By</h3>
              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <Avatar className="w-16 h-16">
                  <AvatarImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold text-lg">John Davidson</p>
                  <p className="text-sm text-muted-foreground">Senior Real Estate Agent</p>
                  <p className="text-sm text-muted-foreground">15 years experience</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90">Contact Agent</Button>
              </div>
            </div>

            <div className="flex gap-4">
              <Button size="lg" className="flex-1 bg-primary hover:bg-primary/90">
                <Calendar className="w-5 h-5 mr-2" />
                Schedule a Tour
              </Button>
              <Button size="lg" variant="outline" className="flex-1">
                Make an Offer
              </Button>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
