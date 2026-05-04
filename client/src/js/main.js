import "../styles/main.css"

const app = document.getElementById("app")

app.innerHTML = `
    <main class="auth-page">
        <section class="auth-card">
            <h1>1 Milliuon Checkboxes</h1>
            <p class="subtitle">Login to start toggling checkboxes in real time</p>


            <form class="auth-form" id="login-form">
                
                <div class="form-group">
                    <label for="username">Username</label>
                    <input
                        id="username"
                        name="username"
                        type="text"
                        placeholder="Enter your username"
                        required
                    />
                </div>
                
                <div class="form-group">
                    <label for="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        required
                    />
                </div>

                <button type="submit">Login</button>
            </form>

        </section>
    
    </main>
`

// Add event listener for login
const login = document.getElementById("login-form")

login.addEventListener("submit", async function(event) {
    event.preventDefault()

    const username = document.getElementById("username").value
    const email = document.getElementById("email").value

    getUserInfo({username, email})

})


async function getUserInfo({username, email}){
    console.log(username, email)
}

