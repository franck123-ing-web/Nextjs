// Importation des modules Next.js et des composants personnalisés
import Head from "next/head"; // Permet de gérer le <head> de la page (titre, meta, SEO...)
import Link from "next/link"; // Permet de créer des liens internes optimisés dans Next.js

// Importation des layouts et composants réutilisables du projet
import MinimalLayout from "@/layouts/Minimal"; // Layout de base pour cette page (structure générale)
import MinimalHeader from "@/components/widgets/MinimalHeader"; // En-tête minimal de la page
import Button from "@/components/elements/base/button/Button"; // Bouton personnalisé
import Card from "@/components/elements/base/card/Card"; // Carte pour encadrer le formulaire
import Input from "@/components/elements/form/input/Input"; // Champ de formulaire (email ici)

export default function Login() {
  return (
    // Layout global avec un titre et une couleur de fond
    <MinimalLayout title="Forgot Password" color="muted">
      <main className="relative min-h-screen">
        {/* En-tête de la page */}
        <MinimalHeader />

        {/* Container qui centre verticalement le contenu */}
        <div className="flex min-h-screen flex-col items-stretch justify-between">
          <div className="flex flex-grow items-center px-6 py-12 md:px-12">
            <div className="container">
              <div className="columns flex items-center">
                <div className="flex-shrink flex-grow md:p-3">
                  
                  {/* Titre et sous-titre */}
                  <div className="mx-auto -mt-10 mb-6 max-w-[420px] font-sans text-center">
                    <h1 className="mb-2 text-center font-sans text-3xl font-light leading-tight text-muted-800 dark:text-muted-100">
                      Recover Password
                    </h1>
                    <p className="text-sm text-center text-muted-500">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </p>
                  </div>

                  {/* Formulaire dans une carte */}
                  <Card
                    shape="smooth"
                    color="contrast"
                    className="mx-auto max-w-[420px] p-6 md:p-8 lg:p-10"
                  >
                    <form className="space-y-3">
                      
                      {/* Champ email */}
                      <div>
                        <Input
                          icon="lucide:mail"
                          color="default"
                          size="lg"
                          placeholder="Ex: johndoe@gmail.com"
                          label="Email Address"
                        />
                      </div>

                      {/* Bouton de reset + lien retour */}
                      <div className="relative">
                        <div className="my-4">
                          <Button
                            color="primary"
                            variant="solid"
                            shadow="primary"
                            size="lg"
                            className="w-full"
                          >
                            Reset Password
                          </Button>
                        </div>

                        {/* Lien retour vers la page login */}
                        <div className="text-center">
                          <Link
                            className="text-sm text-muted-400 underline-offset-4 hover:text-primary-500 hover:underline"
                            href="/auth-login-v2"
                          >
                            Back to Login
                          </Link>
                        </div>
                      </div>
                    </form>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </MinimalLayout>
  );
}
