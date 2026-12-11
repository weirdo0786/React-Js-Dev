function handleSubmit(e){
    e.preventDefault();
    console.log("Form Submitted");
}

export default function Form() {
    return (
        <div>
            <h1>Form in React</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Enter your name' />
                <input type="email" placeholder='Enter your email' />
                <input type="password" placeholder='Enter your password' />
                <button>Submit</button>
            </form>
        </div>
    )
}
