function doSomething() {
    console.log("I did something!");
    }

export default function EventsClick() {
    return (
        <div>
            <h1>Events in React</h1>
            <button onClick={doSomething}>Click Me</button>
        </div>
    )
}