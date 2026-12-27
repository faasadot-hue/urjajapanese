import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-[70vh] px-4 text-center py-20">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
        404
      </h1>
      <p className="text-xl text-muted-foreground mb-10 max-w-2xl">
        We couldn't find the page you were looking for. Let's get you back on track to your language goals.
      </p>
      
      <Link 
        href="/" 
        className="bg-primary text-primary-foreground px-10 py-5 rounded-full text-lg font-bold hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 inline-flex items-center gap-2 group"
      >
        Back to Home
        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
