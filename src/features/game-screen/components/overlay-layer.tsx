import BottomBar from "@/features/hud/components/bottom-bar";
import LeftPanel from "@/features/hud/components/left-panel/left-panel";
import RightPanel from "@/features/hud/components/right-panel";
import TopBar from "@/features/hud/components/top-bar/top-bar";

export default function OverlayLayer() {
    return (
        <div className="absolute inset-0 z-10 pointer-events-none">
            <div className="pointer-events-auto absolute h-full left-0 top-1/2 -translate-y-1/2">
                <LeftPanel />
            </div>

            <div className="pointer-events-auto absolute h-full right-0 top-1/2 -translate-y-1/2">
                <RightPanel />
            </div>

            <div className="pointer-events-auto absolute left-1/2 top-4 -translate-x-1/2">
                <TopBar />
            </div>

            <div className="pointer-events-auto absolute bottom-4 left-1/2 -translate-x-1/2">
                <BottomBar />
            </div>
        </div>
    );
}
