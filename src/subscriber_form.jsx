import './subscribe_form.css';

function Subscriber_form() {
    return (
        <>
            <section class="section__flex section--bg">
                <div>
                    <h2 class="young-serif-regular ">
                        SUBSCRIBE
                    </h2>
                </div>

                <p class="young-serif-regular ">
                    Sign in  with your email to receive news and updates.
                </p>

                <form class="form--padding">
                    <input type="text" placeholder="First name" class="form__input--padding young-serif-regular form__input--form" />
                    <input type="text" placeholder="Last name" class="form__input--padding young-serif-regular form__input--form" />
                    <input type="text" placeholder="Email" class="form__input--padding young-serif-regular form__input--form" />
                    <div class="form__submitInput--pos">
                        <input type="submit" value="Subscribe" class="form__submit--form" />
                    </div>
                </form>

            </section>
        </>
    );
}


export default Subscriber_form