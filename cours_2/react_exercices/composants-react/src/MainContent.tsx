import Section from './Section';
import CoreConcept from './CoreConcept';
import { CORE_CONCEPTS } from './data';
import TabButton from './TabButton';

export default function Main() {
    return (
        <main>
            <Section />
            <section>
                <h2>A la fin de ce cours</h2>
                <p>Le JSX et les composants n'auront plus aucun secrets pour vous !</p>
            </section>
            <section id="core-concepts">
                <h2>Concepts importants</h2>
                <ul>
                    {CORE_CONCEPTS.map((concept, index) => (
                        <CoreConcept key={index} {...concept} />
                    ))}
                </ul>
            </section>
            <section id="examples">
                <h2>Exemples</h2>
                <menu>
                    <TabButton>Components</TabButton>
                    <TabButton>JSX</TabButton>
                    <TabButton>Props</TabButton>
                    <TabButton>State</TabButton>
                </menu>
            </section>
        </main>
    );
}
