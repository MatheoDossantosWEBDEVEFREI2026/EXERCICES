import { type FC, type JSX } from 'react'
import './App.css'
import Header from './components/Header';
import Section from './components/Section';
import {CoreConcept} from './components/CoreConcepts';
import { CORE_CONCEPTS } from './data';
import React from 'react';

const App: FC = () => {

  /*4.4*/
  const coreConcepts: JSX.Element[] = CORE_CONCEPTS.map( (el) => 
    //<CoreConcept title={el.title} description={el.description} image={el.image} /> // solution sans l'optimisation de rendu avec l'utilisation de key 
    <React.Fragment key={el.title}>
      <CoreConcept {...el} />
    </React.Fragment>
    /**
     * L'utilisation d'un composant avec un argument key permet à React 
     * de faire ce qu'on appelle le Diffing, ou Réconciliation en français (voir la partie virtual DOM du cours). 
     * Grâce à la clé, React ne détruit pas et ne recrée pas tout le DOM à chaque changement ; 
     * il déplace ou met à jour uniquement ce qui est nécessaire.
    */
  )

  return (
    <div>
      <Header />
      <main>
        {/**4.1 Ajout de section avec l'id core-concepts et les balises ul*/}
        <section id="core-concepts">
          <ul>
            {coreConcepts} {/**4.4 */}
          </ul>
        </section>
        {/**4.3 Création de 4 composants CoreConcept avec les données de data.ts*/}
        <section id="core-concepts">
          <ul>
            <CoreConcept {...CORE_CONCEPTS[0]} />
            <CoreConcept {...CORE_CONCEPTS[1]} />
            <CoreConcept {...CORE_CONCEPTS[2]} />
            <CoreConcept {...CORE_CONCEPTS[3]} />
          </ul>
        </section>
        <Section />
      </main>
    </div>
  )
}

export default App
