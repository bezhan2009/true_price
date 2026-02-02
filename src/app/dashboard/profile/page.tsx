import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { user } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Mail, Edit, Camera } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <div className="relative">
          {user.banner ? (
            <Image
              src={user.banner}
              alt="Profile banner"
              width={1200}
              height={300}
              className="w-full h-48 object-cover rounded-t-lg"
              data-ai-hint="abstract background"
            />
          ) : (
            <div className="h-48 bg-muted rounded-t-lg"></div>
          )}
          <div className="absolute top-4 right-4">
            <Button variant="secondary">
              <Camera className="mr-2 h-4 w-4" />
              Изменить фон
            </Button>
          </div>
          <div className="absolute -bottom-16 left-6">
            {user.avatar && (
              <Image
                src={user.avatar}
                alt={user.name}
                width={128}
                height={128}
                className="rounded-full border-4 border-card shadow-md"
                data-ai-hint="user avatar"
              />
            )}
          </div>
        </div>
        <div className="flex justify-end p-6 pb-0">
          <Button variant="outline">
            <Edit className="mr-2 h-4 w-4" />
            Редактировать профиль
          </Button>
        </div>
        <CardHeader className="pt-4">
          <CardTitle className="font-headline text-3xl">{user.name}</CardTitle>
          <CardDescription className="flex items-center gap-2">
            <Mail className="h-4 w-4" /> {user.email}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none">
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
