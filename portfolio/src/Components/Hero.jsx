import mainphoto from '../assets/mainphoto.webp'

export function Hero() {
    return (
        <section className="mx-auto flex max-w-5xl flex-col items-center gap-12 px-6 py-16 md:flex-row md:justify-between md:py-28">
            <div className="text-center md:text-left">
                <h1 className="text-[clamp(3rem,8vw,5.25rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
                    Welcome, <br />
                    <span className="text-brand">I'm Keith</span>
                </h1>
                <p className="mt-6 text-lg text-muted md:text-xl">
                    Check out what I've been working on below.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                    <a href="#projects" className="btn btn-primary">See My Projects</a>
                    <a href="#contact-me" className="btn btn-glass">
                        Contact Me<span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>

            {/* The photo in a frame of glass, with its location on a floating chip */}
            <figure className="relative shrink-0">
                <div className="glass-card rounded-[44px] p-2.5">
                    <img
                        className="h-80 w-72 rounded-[34px] object-cover sm:h-96 sm:w-80"
                        src={mainphoto}
                        alt="Keith in Svalbard"
                    />
                </div>
                <figcaption className="glass-float absolute inset-x-6 bottom-6 rounded-[20px] px-4 py-3 text-sm leading-snug">
                    <span className="block font-semibold">📍 Svalbard, Longyearbyen</span>
                    <span className="text-xs text-muted">78.2253° N, 15.6256° E</span>
                </figcaption>
            </figure>
        </section>
    );
}
