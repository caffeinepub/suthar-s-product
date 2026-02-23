import { Mail, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Get in touch with Suthar's Product. We're here to help with your handcrafted wooden product inquiries."
      />
      
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Get in Touch</h1>
              <p className="text-lg text-muted-foreground">
                Have questions about our products? We'd love to hear from you.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <Mail className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <p className="font-medium mb-1">Email</p>
                        <a
                          href="mailto:gtmaster114@gmail.com"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          gtmaster114@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Phone className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <p className="font-medium mb-1">Phone</p>
                        <p className="text-muted-foreground">Coming soon</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-6">
                  <h3 className="font-semibold mb-2">Business Hours</h3>
                  <p className="text-sm text-muted-foreground">
                    We typically respond to inquiries within 24-48 hours.
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
