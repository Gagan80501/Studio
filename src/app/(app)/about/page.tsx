
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PawPrint } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-3xl p-4">
      <div className="mb-8 text-center">
        <h1 className="mb-2 font-headline text-4xl font-bold">About WoofWise</h1>
        <p className="text-muted-foreground">
          Everything for the wise dog owner.
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <PawPrint className="h-6 w-6 text-primary" />
            Our Mission
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            At WoofWise, we believe that every dog deserves the best. Our mission is to empower dog owners with the knowledge, products, and community they need to raise happy, healthy, and well-behaved companions. We're more than just a store; we're a pack of passionate dog lovers dedicated to improving the lives of dogs and their humans.
          </p>
          <p>
            We started WoofWise with a simple idea: to create a one-stop destination for high-quality, thoughtfully curated dog supplies and reliable information. From nutritious food that fuels their adventures to innovative toys that engage their minds, every item in our collection is chosen with care and expertise.
          </p>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <PawPrint className="h-6 w-6 text-primary" />
            What We Offer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
           <p>
            <strong>Nutritious Food:</strong> We partner with top brands to offer a wide range of premium dog foods, catering to different breeds, sizes, and dietary needs. Our selection ensures your dog gets the best fuel for their active life.
          </p>
          <p>
            <strong>Curated Marketplace:</strong> Discover unique and durable products from trusted sellers, including toys, beds, collars, and grooming supplies, all vetted for quality.
          </p>
          <p>
            <strong>Breed Predictor:</strong> Have a mixed-breed dog? Our fun and easy-to-use AI-powered Breed Predictor can help you uncover your dog's unique heritage, giving you insights into their potential traits and health needs.
          </p>
           <p>
            <strong>Expert Advice:</strong> Our Doggo Assistant is here to answer your questions, whether you're looking for the perfect chew toy or advice on a particular breed's behavior.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
