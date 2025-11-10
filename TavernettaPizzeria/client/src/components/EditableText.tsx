import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Edit } from "lucide-react";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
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

interface EditableTextProps {
  section: string;
  contentKey: string;
  type?: "text" | "textarea";
  defaultValue: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export default function EditableText({
  section,
  contentKey,
  type = "text",
  defaultValue,
  className = "",
  as: Component = "p",
}: EditableTextProps) {
  const { isAdmin, editMode } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: contentData } = useQuery<ContentEntry[]>({
    queryKey: ['/api/content', section],
  });

  const existingContent = contentData?.find(
    (item) => item.section === section && item.key === contentKey
  );

  useEffect(() => {
    if (existingContent?.valueText) {
      setValue(existingContent.valueText);
    }
  }, [existingContent]);

  const updateMutation = useMutation({
    mutationFn: async (newValue: string) => {
      if (existingContent) {
        return await apiRequest('PATCH', `/api/content/${existingContent.id}`, { valueText: newValue });
      } else {
        return await apiRequest('POST', '/api/content', {
          section,
          key: contentKey,
          type: 'text',
          valueText: newValue,
          sortOrder: 0
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content', section] });
      queryClient.invalidateQueries({ queryKey: ['/api/content'] });
      toast({
        title: "Sačuvano",
        description: "Sadržaj je uspešno ažuriran",
      });
      setIsOpen(false);
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Greška",
        description: "Nije uspelo čuvanje izmena",
      });
    }
  });

  const handleSave = () => {
    updateMutation.mutate(value);
  };

  return (
    <div className="relative group">
      <Component className={className}>{value}</Component>
      
      {isAdmin && editMode && (
        <Button
          size="sm"
          variant="outline"
          className="absolute -right-12 top-0 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => setIsOpen(true)}
          data-testid={`button-edit-${contentKey}`}
        >
          <Edit className="w-3 h-3" />
        </Button>
      )}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Izmeni tekst</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            {type === "textarea" ? (
              <Textarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                rows={6}
                data-testid="textarea-edit"
              />
            ) : (
              <Input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                data-testid="input-edit"
              />
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Otkaži
            </Button>
            <Button onClick={handleSave} disabled={updateMutation.isPending}>
              {updateMutation.isPending ? "Čuvanje..." : "Sačuvaj"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
