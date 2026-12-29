export default function About() {
  return (
    <section className="container section split" id="about">
      <h2>About me</h2>
      <div className="bio">
        <p>
          I’m John Ellis, also known as{' '}
          <a href="https://github.com/jaxellis">JaxEllis</a> on GitHub. I’m a
          frontend developer who likes to take apart the interfaces I use every
          day and make them work better.
        </p>
        <p>
          A lot of my projects start with a small frustration, like opening a
          Steam link in the wrong app or copying movie details into a forum
          post. I build tools to fix those problems and share the code so others
          can adapt it.
        </p>
      </div>
    </section>
  );
}
