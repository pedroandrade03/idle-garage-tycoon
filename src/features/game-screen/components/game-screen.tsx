import BackgroundLayer from "./background-layer";
import OverlayLayer from "./overlay-layer";

export default function GameScreen() {
    return (
        <main className="relative h-screen w-full overflow-hidden">
            <BackgroundLayer />
            <OverlayLayer />
        </main>
    );
}