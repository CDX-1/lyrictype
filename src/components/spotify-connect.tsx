import { FaSpotify } from "react-icons/fa6";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";

export function SpotifyConnect() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Connect Spotify</CardTitle>
                <CardDescription>
                    You must connect your Spotify account
                </CardDescription>
            </CardHeader>
            
            <CardContent>
                <Button
                    className="border-green-400/30! bg-green-300/10! hover:cursor-pointer"
                    variant="outline"
                    size="lg"
                >
                    <FaSpotify />
                    <span>Connect Spotify</span>
                </Button>
            </CardContent>
        </Card>
    );
}