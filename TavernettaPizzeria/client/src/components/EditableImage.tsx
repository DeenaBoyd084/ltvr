import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Edit } from "lucide-react";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

interface ContentEntry {
  id: string;
  section: string;
  key: string;
  type: string;
  valueText: string | null;
  valueJson: string | null;
  valueAssetId: string | null;
  sortOrder: number | null;
}

interface Asset {
  id: string;
  filename: string;
  altText: string | null;
  width: number | null;
  height: number | null;
  contentType: string;
  url: string;
}

interface EditableImageProps {
  section: string;
  contentKey: string;
  currentSrc: string;
  alt?: string;
  className?: string;
}

export default function EditableImage({
  section,
  contentKey,
  currentSrc,
  alt = "",
  className = "",
}: EditableImageProps) {
  const { isAdmin, editMode } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState(currentSrc);
  const [altText, setAltText] = useState(alt);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: contentData } = useQuery<ContentEntry[]>({
    queryKey: ['/api/content', section],
  });

  const { data: assetsData } = useQuery<Asset[]>({
    queryKey: ['/api/assets'],
  });

  const existingContent = contentData?.find(
    (item) => item.section === section && item.key === contentKey
  );

  useEffect(() => {
    if (existingContent?.valueAssetId && assetsData) {
      const asset = assetsData.find(a => a.id === existingContent.valueAssetId);
      if (asset) {
        setImageSrc(asset.url);
        if (asset.altText) setAltText(asset.altText);
      }
    }
  }, [existingContent, assetsData]);

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('altText', altText);

      const response = await fetch('/api/assets', {
        method: 'POST',
        body: formData,
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      return response.json();
    },
    onSuccess: async (asset) => {
      if (existingContent) {
        await fetch(`/api/content/${existingContent.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ valueAssetId: asset.id }),
          credentials: 'include'
        });
      } else {
        await fetch('/api/content', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            section,
            key: contentKey,
            type: 'image',
            valueAssetId: asset.id,
            sortOrder: 0
          }),
          credentials: 'include'
        });
      }

      setImageSrc(asset.url);
      queryClient.invalidateQueries({ queryKey: ['/api/content', section] });
      queryClient.invalidateQueries({ queryKey: ['/api/content'] });
      queryClient.invalidateQueries({ queryKey: ['/api/assets'] });
      
      toast({
        title: "Sačuvano",
        description: "Slika je uspešno ažurirana",
      });
      
      setIsOpen(false);
      setSelectedFile(null);
      setPreviewUrl(null);
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Greška",
        description: "Nije uspeo upload slike",
      });
    }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = () => setPreviewUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (selectedFile) {
      uploadMutation.mutate(selectedFile);
    }
  };

  return (
    <div className="relative group">
      <img src={imageSrc} alt={altText} className={className} />
      
      {isAdmin && editMode && (
        <Button
          size="sm"
          variant="outline"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => setIsOpen(true)}
          data-testid={`button-edit-image-${contentKey}`}
        >
          <Edit className="w-3 h-3 mr-1" />
          Izmeni
        </Button>
      )}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Izmeni sliku</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="altText">Alt tekst</Label>
              <Input
                id="altText"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                placeholder="Opis slike"
                data-testid="input-alt-text"
              />
            </div>
            
            <div>
              <Label>Odaberi novu sliku</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                data-testid="input-file"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="w-full mt-2"
                data-testid="button-choose-file"
              >
                <Upload className="w-4 h-4 mr-2" />
                {selectedFile ? selectedFile.name : "Odaberi sliku"}
              </Button>
            </div>

            {previewUrl && (
              <div className="border rounded-lg p-2">
                <img src={previewUrl} alt="Preview" className="w-full h-auto rounded" />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setIsOpen(false);
              setSelectedFile(null);
              setPreviewUrl(null);
            }}>
              Otkaži
            </Button>
            <Button 
              onClick={handleSave} 
              disabled={!selectedFile || uploadMutation.isPending}
            >
              {uploadMutation.isPending ? "Upload..." : "Sačuvaj"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
