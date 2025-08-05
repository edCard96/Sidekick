import { Link } from "wouter";
import { Camera, History, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PsaVerification from "@/components/psa-verification";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img 
                src="/attached_assets/SidekickLogo.png" 
                alt="Sidekick Logo" 
                className="w-10 h-10"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Sidekick</h1>
                <p className="text-xs text-gray-500">Your Grading Buddy</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                className="text-gray-600 hover:text-primary transition-colors"
                data-testid="button-history"
              >
                <History className="w-5 h-5" />
              </button>
              <button 
                className="text-gray-600 hover:text-primary transition-colors"
                data-testid="button-profile"
              >
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-psa-light text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Professional Card Grading Made Simple
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Get instant PSA-level analysis with our AI-powered grading system. 
                Scan, analyze, and verify your trading cards in seconds.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/scanner">
                  <Button 
                    size="lg" 
                    className="bg-white text-primary font-semibold hover:bg-gray-50 w-full sm:w-auto"
                    data-testid="button-start-scanning"
                  >
                    <Camera className="w-5 h-5 mr-2" />
                    Start Scanning
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white text-white hover:bg-white hover:text-primary w-full sm:w-auto"
                  data-testid="button-view-features"
                >
                  View Features
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <img 
                  src="/homeImage1.png" 
                  alt="Francisco Lindor baseball card - Professional grading example"
                  className="rounded-2xl shadow-2xl w-full"
                  data-testid="img-hero-baseball-card"
                />
                <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">9.5</div>
                    <div className="text-sm text-gray-600">PSA Grade</div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <img 
                  src="/PokemonCard.png" 
                  alt="Pokemon card - Professional grading example"
                  className="rounded-2xl shadow-2xl w-full"
                  data-testid="img-hero-pokemon-card"
                />
                <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">9</div>
                    <div className="text-sm text-gray-600">PSA Grade</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* PSA Verification Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <PsaVerification />
          
          {/* Grading Recommendations */}
          <Card className="overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-6">
              <h3 className="text-xl font-bold mb-2">Grading Recommendations</h3>
              <p className="text-amber-100">Professional submission advice</p>
            </div>
            
            <CardContent className="p-6 space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <i className="fas fa-thumbs-up text-blue-500 text-xl mt-1"></i>
                  <div>
                    <div className="font-semibold text-blue-800">Ready for Analysis</div>
                    <div className="text-sm text-blue-600 mt-1">Upload or scan a card to get started</div>
                    <div className="text-xs text-blue-500 mt-2">Get professional grading estimates</div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">Submission Options:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span>Regular Service</span>
                    <span className="font-medium">$25 - 45 days</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span>Express Service</span>
                    <span className="font-medium">$75 - 10 days</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Overview */}
        <Card className="overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Professional Card Analysis Features
            </h2>
            <p className="text-gray-600">Industry-leading technology for accurate card grading</p>
          </div>
          
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="bg-psa-blue text-white p-3 rounded-full inline-block mb-4">
                  <i className="fas fa-robot text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">AI Analysis</h3>
                <p className="text-sm text-gray-600">
                  Computer vision technology analyzes every detail of your card
                </p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="bg-grade-excellent text-white p-3 rounded-full inline-block mb-4">
                  <i className="fas fa-certificate text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">PSA Integration</h3>
                <p className="text-sm text-gray-600">
                  Direct integration with PSA database for verification
                </p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="bg-purple-500 text-white p-3 rounded-full inline-block mb-4">
                  <i className="fas fa-mobile-alt text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Mobile First</h3>
                <p className="text-sm text-gray-600">
                  Optimized for mobile scanning and on-the-go analysis
                </p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="bg-amber-500 text-white p-3 rounded-full inline-block mb-4">
                  <i className="fas fa-chart-line text-xl"></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Market Insights</h3>
                <p className="text-sm text-gray-600">
                  Get grading recommendations and value estimates
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/attached_assets/Sidekick logo_1754435896222.png" 
                  alt="Sidekick Logo" 
                  className="w-10 h-10"
                />
                <div>
                  <h3 className="text-xl font-bold">Sidekick</h3>
                  <p className="text-gray-400">Your Grading Buddy</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                The most advanced trading card grading analysis platform. 
                Get professional-grade assessments using PSA standards.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-twitter text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-facebook text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/scanner" className="hover:text-white transition-colors">Card Scanner</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">PSA Verification</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Grade Analysis</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Market Insights</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Sidekick. All rights reserved. PSA integration via official API.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
