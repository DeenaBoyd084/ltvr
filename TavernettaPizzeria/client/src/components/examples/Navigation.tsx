import Navigation from '../Navigation';

export default function NavigationExample() {
  return (
    <div className="h-screen bg-background">
      <Navigation />
      <div className="pt-32 px-6">
        <h1 className="text-2xl font-bold">Navigation Example</h1>
        <p className="mt-4">Scroll down to see the navigation bar change on scroll.</p>
      </div>
    </div>
  );
}
