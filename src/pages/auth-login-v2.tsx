// Importation des modules de base de Next.js
import Head from "next/head"; // Pour gérer le <head> (SEO, titre, meta)
import Image from "next/image"; // Optimisation des images dans Next.js
import Link from "next/link"; // Liens internes optimisés (navigation côté client)

// Importation des layouts et composants personnalisés
import MinimalLayout from "@/layouts/Minimal"; // Layout principal (structure globale de la page)
import Button from "@/components/elements/base/button/Button"; // Bouton personnalisé
import Checkbox from "@/components/elements/form/checkbox/Checkbox"; // Checkbox personnalisée
import Input from "@/components/elements/form/input/Input"; // Champ de formulaire
import LogoText from "@/components/vector/LogoText"; // Logo textuel de l’appli
import ThemeSwitcher from "@/components/widgets/ThemeSwitcher"; // Switcher clair/sombre

// Déclaration du composant de page LoginV2
export default function LoginV2() {
  return (
    // Utilisation du layout minimal avec un titre
    <MinimalLayout title="Login" color="muted">
      <main className="relative min-h-screen">
        {/* Wrapper principal : écran divisé en 2 colonnes (formulaire / image) */}
        <div className="flex min-h-screen bg-white dark:bg-muted-950">
          
          {/* Colonne gauche : le formulaire */}
          <div className="relative flex w-full lg:max-w-xl flex-1 grow flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20">
            
            {/* Barre supérieure avec logo + switcher de thème */}
            <div className="absolute inset-x-0 top-6 mx-auto w-full max-w-md px-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {/* Logo cliquable qui renvoie à la page d’accueil */}
                  <Link href="/">
                    <LogoText className="h-6 text-primary-500" />
                  </Link>
                </div>
                <div className="flex items-center justify-end">
                  <ThemeSwitcher /> {/* Bouton pour changer thème clair/sombre */}
                </div>
              </div>
            </div>

            {/* Contenu centré (formulaire) */}
            <div className="mx-auto w-full max-w-md px-8">
              <div>
                {/* Titre de la page */}
                <h2 className="mt-6 font-sans text-3xl font-light leading-9 text-muted-800 dark:text-muted-100">
                  Sign in to account
                </h2>
                {/* Lien pour créer un compte si l’utilisateur n’en a pas */}
                <p className="max-w mt-2 space-x-2 text-sm leading-5 text-muted-600 dark:text-muted-400">
                  <span>Don&lsquo;t have an account?</span>
                  <Link
                    href="/auth-signup"
                    className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                  >
                    Sign Up
                  </Link>
                </p>
              </div>

              {/* Zone formulaire */}
              <div className="mt-8">
                <div className="mt-6">
                  {/* Formulaire avec champs email, password et bouton submit */}
                  <form action="#" method="POST" className="space-y-6">
                    <div className="space-y-4">
                      {/* Champ email */}
                      <Input
                        icon="lucide:mail"
                        label="Email address"
                        placeholder="ex: johndoe@gmail.com"
                      />

                      {/* Champ mot de passe */}
                      <Input
                        type="password"
                        icon="lucide:lock"
                        label="Password"
                        placeholder=""
                      />
                    </div>

                    {/* Ligne Remember me + lien Forgot password */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Checkbox
                          id="remember-me"
                          label="Remember me"
                          shape="full"
                          color="primary"
                        />
                      </div>

                      {/* Lien mot de passe oublié */}
                      <div className="text-sm leading-5">
                        <Link
                          href="/auth-forgot"
                          className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                        >
                          Forgot your password?
                        </Link>
                      </div>
                    </div>

                    {/* Bouton de connexion */}
                    <div className="mt-6">
                      <span className="block w-full rounded-md shadow-sm">
                        <Button
                          type="submit"
                          color="primary"
                          className="w-full"
                        >
                          {/* ⚠️ Ici le bouton contient un lien direct vers le dashboard */}
                          {/* Normalement on ferait un appel API d’authentification */}
                          <Link
                            href="/dashboard-sales"
                            className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                          >
                            Sign In
                          </Link>
                        </Button>
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne droite : Image d’illustration visible seulement en grand écran */}
          <div className="relative hidden w-0 flex-1 lg:block bg-white dark:bg-muted-900">
            <Image
              className="absolute inset-0 h-full w-full object-cover"
              src="/img/ui/5.png"
              alt=""
              width={800}
              height={600}
            />
          </div>
        </div>
      </main>
    </MinimalLayout>
  );
}
