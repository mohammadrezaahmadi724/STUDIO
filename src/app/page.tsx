import { Button } from '@/components/ui/button';
import { getCurrentUser } from '@/lib/auth';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default async function Home() {
  const user = await getCurrentUser();

  const features = [
    'Todo Management',
    'Real-time Search & Filter',
    'User & Role Management',
    'Analytics Dashboard',
    'Responsive Design',
    'Secure Authentication',
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-primary">
          PanelPro
        </Link>
        <nav>
          {user ? (
            <Button asChild>
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
          ) : (
            <Button asChild variant="ghost">
              <Link href="/login">Login</Link>
            </Button>
          )}
        </nav>
      </header>
      <main className="flex-grow flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-primary">
              <span className="block">Elevate Your Productivity</span>
              <span className="block text-accent">with PanelPro</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
              The all-in-one solution for task management, user administration, and data analytics. Built for performance and designed for clarity.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href={user ? '/dashboard' : '/signup'}>
                  Get Started <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>

          <div id="features" className="mt-20 md:mt-32">
            <h2 className="text-3xl font-bold text-center mb-12 text-primary">
              Powerful Features, Simplified
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">{feature}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} PanelPro. All rights reserved.</p>
      </footer>
    </div>
  );
}
