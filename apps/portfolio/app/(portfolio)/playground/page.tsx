import PortfolioPageShell from "../_components/PortfolioPageShell";
import Interactions from "./_sections/Interactions";
import Works from "./_sections/Works";

export const metadata = {
  title: "Playground",
  description: "아이디어 공장",
};

export default function PlaygroundPage() {
  return (
    <PortfolioPageShell
      title={metadata.title}
      description={metadata.description}
      contentClassName="space-y-16"
    >
      <Works />
      <Interactions />
    </PortfolioPageShell>
  );
}
