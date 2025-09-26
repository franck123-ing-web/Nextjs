// Import des modules nécessaires de Next.js
import Head from "next/head"; // Permet de modifier la balise <head> (SEO, titre, meta...)
import Image from "next/image"; // Optimisation et affichage des images
import Link from "next/link"; // Gestion des liens internes (navigation côté client)

// Import des layouts et composants personnalisés
import MinimalLayout from "@/layouts/Minimal"; // Layout global minimaliste
import MinimalHeader from "@/components/widgets/MinimalHeader"; // En-tête minimal (logo, nav, etc.)
import Button from "@/components/elements/base/button/Button"; // Bouton stylisé
import Card from "@/components/elements/base/card/Card"; // Carte pour encadrer le contenu
import Checkbox from "@/components/elements/form/checkbox/Checkbox"; // Case à cocher personnalisée
import Input from "@/components/elements/form/input/Input"; // Champ de saisie stylisé

// Déclaration du composant Signupv2
export default function Signupv2() {
  return (
    // Utilisation du layout global MinimalLayout
    <MinimalLayout title="Signup" color="muted">
      {/* Contenu principal */}
      <main className="relative min-h-screen">
        {/* En-tête minimal */}
        <MinimalHeader />

        {/* Container principal qui occupe toute la hauteur */}
        <div className="flex min-h-screen flex-col items-stretch justify-between">
          {/* Contenu centré verticalement */}
          <div className="flex grow items-center justify-center px-6 py-12 md:px-12">
            <div className="relative mx-auto w-full max-w-7xl px-0 lg:px-8">
              <div className="w-full">
                {/* Carte au centre de la page */}
                <div className="mt-12 flex w-full max-w-lg mx-auto lg:mx-0 lg:max-w-full justify-center md:px-6">
                  {/* Carte contenant le formulaire */}
                  <Card
                    color="contrast"
                    shadow="flat"
                    className="flex w-full overflow-hidden"
                  >
                    {/* Partie gauche (image) affichée seulement en mode grand écran */}
                    <div className="relative hidden h-auto w-full border-e border-muted-200 bg-muted-100 bg-cover dark:border-muted-800 lg:block lg:w-1/2">
                      <Image
                        className="absolute inset-0 h-full w-full object-cover"
                        src="/img/ui/13.png" // Image illustrative
                        alt=""
                        width={800}
                        height={600}
                      />
                    </div>

                    {/* Partie droite (formulaire) */}
                    <div className="w-full rounded-lg p-5 font-sans max-w-lg mx-auto lg:mx-0 lg:max-w-full lg:w-1/2 lg:rounded-s-none">
                      {/* Titre du formulaire */}
                      <h3 className="py-4 text-center text-2xl text-muted-800 dark:text-muted-100">
                        Create an Account
                      </h3>

                      {/* Formulaire d'inscription */}
                      <form className="mx-auto mb-4 w-full max-w-md rounded px-3 md:px-8 md:pb-8 pt-6">
                        {/* Champs du formulaire en grille */}
                        <div className="grid grid-cols-12 gap-4">
                          {/* Champ Prénom */}
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              icon="lucide:user"
                              color="default"
                              placeholder="Ex: John"
                              label="First Name"
                            />
                          </div>

                          {/* Champ Nom */}
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              icon="lucide:user"
                              color="default"
                              placeholder="Ex: Doe"
                              label="Last Name"
                            />
                          </div>

                          {/* Champ Email */}
                          <div className="col-span-12">
                            <Input
                              icon="lucide:mail"
                              label="Email address"
                              placeholder="ex: johndoe@gmail.com"
                            />
                          </div>

                          {/* Champ Mot de passe */}
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              type="password"
                              icon="lucide:lock"
                              color="default"
                              placeholder=""
                              label="Password"
                            />
                          </div>

                          {/* Champ Confirmation mot de passe */}
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              type="password"
                              icon="lucide:lock"
                              color="default"
                              placeholder=""
                              label="Confirm Password"
                            />
                          </div>
                        </div>

                        {/* Section avec "Remember me" et "Forgot password" */}
                        <div className="my-6 flex flex-col md:flex-row md:items-center space-y-6 md:space-y-0 justify-between">
                          {/* Case à cocher */}
                          <div className="flex items-center">
                            <Checkbox
                              id="remember-me"
                              label="Remember me"
                              shape="full"
                              color="primary"
                            />
                          </div>

                          {/* Lien "Mot de passe oublié" */}
                          <div className="text-sm leading-5">
                            <Link
                              href="/auth-forgot"
                              className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                            >
                              Forgot your password?
                            </Link>
                          </div>
                        </div>

                        {/* Bouton de validation */}
                        <div className="mt-6">
                          <Button
                            type="submit"
                            color="primary"
                            size="lg"
                            className="w-full"
                          >
                            Create Account
                          </Button>
                        </div>

                        {/* Séparateur */}
                        <hr className="my-6 border-t border-muted-200 dark:border-muted-800" />

                        {/* Lien vers la page de connexion */}
                        <div className="text-center">
                          <p className="mt-8 space-x-2 font-sans text-sm leading-5 text-muted-600 dark:text-muted-400">
                            <span>Have an account?</span>
                            <Link
                              href="/auth-login-v2"
                              className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                            >
                              Sign In
                            </Link>
                          </p>
                        </div>
                      </form>
                    </div>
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
