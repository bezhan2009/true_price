import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { user } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Mail, Edit } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader className="text-center">
            {user.avatar && (
                 <Image
                    src={user.avatar}
                    alt={user.name}
                    width={128}
                    height={128}
                    className="rounded-full mx-auto border-4 border-card shadow-md"
                    data-ai-hint="user avatar"
                />
            )}
            <CardTitle className="font-headline text-3xl mt-4">{user.name}</CardTitle>
            <CardDescription className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4"/> {user.email}
            </CardDescription>
            <div className="pt-4">
                <Button variant="outline">
                    <Edit className="mr-2 h-4 w-4" />
                    Редактировать профиль
                </Button>
            </div>
        </CardHeader>
        <CardContent className="mt-4">
          <div className="prose max-w-none text-center mx-auto">
            <p>{user.bio}</p>
          </div>
          <div className="mt-6">
            <h3 className="text-lg font-headline font-semibold text-center mb-4">Навыки</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {user.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm px-3 py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
