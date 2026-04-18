import { Building2,  Mail, Phone, MapPin, X } from "lucide-react";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = ["About Us", "Properties", "Agents", "Blog", "Contact"];
  const propertyTypes = ["Apartments", "Villas", "Houses", "Offices", "Land"];
  const resources = ["FAQs", "Privacy Policy", "Terms of Service", "Careers", "Support"];

  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-8 h-8 text-primary" />
              <span className="text-2xl font-semibold">Golal Estates</span>
            </div>
            <p className="text-white/80 mb-6">
              Your trusted partner in finding the perfect property. Excellence in real estate since 2009.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                <FaFacebookF className="w-5 h-5"/>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
               
                <X className="w-5 h-5"/>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                
                <FaInstagram className="w-5 h-5"/>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
              
                <FaLinkedinIn className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/80 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Property Types</h3>
            <ul className="space-y-3">
              {propertyTypes.map((type) => (
                <li key={type}>
                  <a href="#" className="text-white/80 hover:text-primary transition-colors">
                    {type}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-white/80">123 Real Estate Ave, Suite 100, CA 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+1234567890" className="text-white/80 hover:text-primary transition-colors">
                  +1 (234) 567-8900
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:info@golalestates.com" className="text-white/80 hover:text-primary transition-colors">
                  info@golalestates.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © {currentYear} Golal Estates. All rights reserved.
            </p>
            <div className="flex gap-6">
              {resources.slice(1, 3).map((resource) => (
                <a key={resource} href="#" className="text-white/60 hover:text-primary text-sm transition-colors">
                  {resource}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
