import './Home.css';
const Home = () => {
    return (
        <>
        <div >
            <h1 className = "home">Welcome to S3 DATACOM SOLUTIONS</h1>
            <p className = "p1"><small>CONNECT-INTEGRATE-TRANSFORM</small></p>
            <p className = "p2"> Ai-driven application that simplify everyday life for citizens and give local businesses the tools to thrive.<br></br>Built in Hyderabad,India.</p>
        </div>
            <div className="home-grid">
            <article className="home-card">
                <span>◇ 01</span>
                <h3>AI-FIRST</h3>
                <p>In every product we build</p>
            </article>

            <article className="home-card">
                <span>◇ 02</span>
                <h3>Citizens · Vendors</h3>
                <p>The people we build for</p>
            </article>

            <article className="home-card">
                <span>◇ 03</span>
                <h3>Hyderabad</h3>
                <p>Where we build in India</p>
            </article>

            <article className="home-card">
                <span>◇ 04</span>
                <h3>OPEN</h3>
                <p>Training programme intake</p>
            </article>
            </div>
        </>
    )
};

export default Home;