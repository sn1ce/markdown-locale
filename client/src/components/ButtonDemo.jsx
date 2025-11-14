import Button from './ui/Button'
import './ButtonDemo.css'

function ButtonDemo() {
  return (
    <div className="button-demo">
      <div className="container">
        <h1 className="demo-title">Button Showcase</h1>
        
        <section className="demo-section">
          <h2>Regular Buttons</h2>
          <div className="button-row">
            <Button variant="default">Default Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="secondary">Secondary Button</Button>
          </div>
        </section>

        <section className="demo-section">
          <h2>Holographic Buttons ✨</h2>
          <div className="button-row">
            <Button holo size="sm">Small Holo</Button>
            <Button holo size="md">Medium Holo</Button>
            <Button holo size="lg">Large Holo</Button>
          </div>
        </section>

        <section className="demo-section">
          <h2>Different Sizes</h2>
          <div className="button-row">
            <Button variant="default" size="sm">Small</Button>
            <Button variant="default" size="md">Medium</Button>
            <Button variant="default" size="lg">Large</Button>
          </div>
        </section>

        <section className="demo-section">
          <h2>In Action</h2>
          <div className="button-row">
            <Button holo onClick={() => alert('Holo clicked!')}>
              Click Me!
            </Button>
            <Button variant="outline" onClick={() => alert('Outline clicked!')}>
              Or Me!
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ButtonDemo
