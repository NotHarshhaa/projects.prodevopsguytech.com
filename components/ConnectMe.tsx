import { Button } from "@/components/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/components/ui/dialog";
import siteMetadata from "@/data/siteMetadata";
import { Youtube, Linkedin, Github, X, Mail } from "lucide-react";

export function SocialMediaDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="rounded-pill border-ash bg-transparent uppercase tracking-tight">Connect With Me</Button>
      </DialogTrigger>
      <DialogContent className="bg-parchment dark:bg-[#242220] border-ash">
        <DialogHeader>
          <DialogTitle className="font-serif font-normal text-off-black">Social & Community</DialogTitle>
          <DialogDescription className="text-graphite">
            Connect with me across platforms, explore open-source projects, and stay updated.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-4">
          {siteMetadata.github && (
            <Button
              variant="outline"
              className="flex items-center justify-start gap-2.5 rounded-pill border-ash bg-transparent hover:bg-periwinkle-mist/30 uppercase tracking-tight"
              onClick={() => window.open(siteMetadata.github, "_blank", "noopener,noreferrer")}
            >
              <Github className="h-4 w-4" />
              GitHub
            </Button>
          )}

          {siteMetadata.linkedin && (
            <Button
              variant="outline"
              className="flex items-center justify-start gap-2.5 rounded-pill border-ash bg-transparent hover:bg-periwinkle-mist/30 uppercase tracking-tight"
              onClick={() => window.open(siteMetadata.linkedin, "_blank", "noopener,noreferrer")}
            >
              <Linkedin className="h-4 w-4 text-lake-blue" />
              LinkedIn
            </Button>
          )}

          {siteMetadata.youtube && (
            <Button
              variant="outline"
              className="flex items-center justify-start gap-2.5 rounded-pill border-ash bg-transparent hover:bg-periwinkle-mist/30 uppercase tracking-tight"
              onClick={() => window.open(siteMetadata.youtube, "_blank", "noopener,noreferrer")}
            >
              <Youtube className="h-4 w-4" />
              YouTube
            </Button>
          )}

          {siteMetadata.x && (
            <Button
              variant="outline"
              className="flex items-center justify-start gap-2.5 rounded-pill border-ash bg-transparent hover:bg-periwinkle-mist/30 uppercase tracking-tight"
              onClick={() => window.open(siteMetadata.x, "_blank", "noopener,noreferrer")}
            >
              <X className="h-4 w-4" />
              X (Twitter)
            </Button>
          )}

          {siteMetadata.email && (
            <Button
              variant="outline"
              className="flex items-center justify-start gap-2.5 rounded-pill border-ash bg-transparent hover:bg-periwinkle-mist/30 uppercase tracking-tight"
              onClick={() => window.location.href = `mailto:${siteMetadata.email}`}
            >
              <Mail className="h-4 w-4" />
              Email
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}