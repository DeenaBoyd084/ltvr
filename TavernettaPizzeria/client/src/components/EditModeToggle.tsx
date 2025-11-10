import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Edit, Eye, LogOut } from "lucide-react";

export default function EditModeToggle() {
  const { isAdmin, logout, editMode, setEditMode } = useAuth();

  if (!isAdmin) return null;

  return (
    <>
      <div className="fixed top-20 right-6 z-50 flex flex-col gap-2">
        <Button
          size="lg"
          onClick={() => setEditMode(!editMode)}
          className="shadow-lg"
          data-testid="button-toggle-edit-mode"
        >
          {editMode ? (
            <>
              <Eye className="w-4 h-4 mr-2" />
              Pregledaj
            </>
          ) : (
            <>
              <Edit className="w-4 h-4 mr-2" />
              Izmeni
            </>
          )}
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={logout}
          className="shadow-lg"
          data-testid="button-logout"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Odjava
        </Button>
      </div>
      
      {editMode && (
        <div className="fixed inset-0 pointer-events-none z-40">
          <div className="absolute top-0 left-0 right-0 bg-primary/10 backdrop-blur-sm p-2 text-center font-semibold pointer-events-auto">
            EDIT MOD AKTIVAN - Kliknite na "Izmeni" dugme pored sadržaja koji želite da promenite
          </div>
        </div>
      )}
    </>
  );
}
