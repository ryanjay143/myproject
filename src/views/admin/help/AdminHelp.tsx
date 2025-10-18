import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Search, LifeBuoy, BookOpen, UserCircle, CreditCard, ShieldCheck, ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

// --- Sample Data ---

const helpCategories = [
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: 'Getting Started',
    description: 'Learn the basics of setting up and using our platform.',
  },
  {
    icon: <UserCircle className="h-8 w-8 text-primary" />,
    title: 'Account Management',
    description: 'Manage your profile, password, and personal details.',
  },
  {
    icon: <CreditCard className="h-8 w-8 text-primary" />,
    title: 'Billing & Subscriptions',
    description: 'Understand your invoices, payments, and subscription plans.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Security & Privacy',
    description: 'Information about how we protect your data and privacy.',
  },
];

const faqItems = [
  {
    question: 'How do I reset my password?',
    answer: 'You can reset your password by navigating to the Settings > Security page. If you are logged out, you can click the "Forgot Password" link on the login page and follow the instructions sent to your email.',
  },
  {
    question: 'Where can I find my invoices?',
    answer: 'All your past and current invoices are available in the Billing & Subscriptions section. You can view, download, and print them from there.',
  },
  {
    question: 'How do I add a new user to my team?',
    answer: 'If your plan supports multiple users, you can invite new team members from the "Team Management" section in your account settings. You will need their email address to send an invitation.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, including Visa, Mastercard, and American Express. For enterprise plans, we also support bank transfers.',
  },
];

// --- Main Component ---

function AdminHelp() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section with Search */}
        <div className="text-center py-16 px-6 rounded-lg bg-muted/50 border border-border">
          <LifeBuoy className="h-16 w-16 mx-auto text-primary mb-4" />
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">How can we help you?</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Search our knowledge base or browse categories to find the answers you need.
          </p>
          <div className="mt-8 max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for articles..."
                className="w-full pl-12 pr-4 py-3 h-14 text-lg rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Help Categories */}
        <div className="my-16">
          <h2 className="text-3xl font-bold text-center mb-8">Browse by Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {helpCategories.map((category) => (
              <HelpCategoryCard key={category.title} {...category} />
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="my-16 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left">{item.question}</AccordionTrigger>

                <AccordionContent className="text-base text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact Support Section */}
        <Card className="shadow-lg bg-muted/50 border-border text-center">
          <CardHeader>
            <CardTitle className="text-2xl">Still can't find what you're looking for?</CardTitle>
            <CardDescription className="text-lg">Our support team is here to help you.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="lg" className="group">
              Contact Support <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

// --- Helper Component for Category Cards ---

interface HelpCategoryCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

function HelpCategoryCard({ icon, title, description }: HelpCategoryCardProps) {
  return (
    <Card className="text-center p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </Card>
  );
}

export default AdminHelp;