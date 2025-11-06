import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="text-center space-y-8 max-w-md">
        <div className="relative">
          <h1 className="text-9xl font-extralight text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 animate-pulse">
            404
          </h1>
          <div className="absolute inset-0 text-9xl font-extralight text-pink-300/20 -z-10 transform translate-x-1 translate-y-1">
            404
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-light text-gray-700 tracking-wide">
            Page Not Found
          </h2>
          <p className="text-gray-600 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
        <div className="flex justify-center space-x-2 py-4">
          <div className="w-2 h-2 bg-pink-300 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-purple-200 rounded-full animate-bounce delay-150"></div>
          <div className="w-2 h-2 bg-pink-200 rounded-full animate-bounce delay-300"></div>
        </div>
        <div className="pt-2">
          <Link href="/">
            <Button 
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Return Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}