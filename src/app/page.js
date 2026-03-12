import Link from "next/link";
import {
  LockClosedIcon,
  CloudArrowUpIcon,
  ShieldCheckIcon,
  ServerStackIcon,
  ChartBarIcon
} from "@heroicons/react/24/outline";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">

      
      <header className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">
          PrivateVault
        </h1>

        <div className="space-x-4">
          <Link
            href="/login"
            className="text-gray-700 hover:text-black font-medium"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Get Started
          </Link>
        </div>
      </header>

      
      <section className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-16 items-center">

        
        <div>

          <h2 className="text-5xl font-extrabold text-gray-900 leading-tight">
            Build Your Own
            <span className="block text-black">
              Secure Private Cloud
            </span>
          </h2>

          <p className="mt-6 text-lg text-gray-700 max-w-xl">
            PrivateVault lets you securely store, manage, and access your
            files through a self-hosted private cloud system designed
            with encryption, authentication, and strong access control.
          </p>

          <div className="mt-10 flex gap-4">

            <Link
              href="/register"
              className="bg-black text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-gray-800 transition"
            >
              Create Account
            </Link>

            <Link
              href="/login"
              className="border border-gray-400 px-6 py-3 rounded-lg text-lg hover:border-black transition"
            >
              Login
            </Link>

          </div>

        </div>

        
        <div className="bg-white rounded-2xl shadow-xl p-10">

          <h3 className="text-xl font-semibold mb-6">
            Why PrivateVault?
          </h3>

          <div className="space-y-5">

            <Feature
              icon={LockClosedIcon}
              title="Encrypted Storage"
              text="Files are protected using strong encryption mechanisms."
            />

            <Feature
              icon={ShieldCheckIcon}
              title="Secure Authentication"
              text="User identity is verified using JWT-based authentication."
            />

            <Feature
              icon={CloudArrowUpIcon}
              title="Easy File Upload"
              text="Upload and manage files with a simple interface."
            />

            <Feature
              icon={ServerStackIcon}
              title="Self Hosted"
              text="Run your own private cloud infrastructure."
            />

            <Feature
              icon={ChartBarIcon}
              title="Storage Analytics"
              text="Track storage usage and file statistics."
            />

          </div>

        </div>

      </section>

      
      <section className="bg-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center text-gray-900">
            Designed for Security and Control
          </h2>

          <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
            PrivateVault demonstrates how modern cloud systems can
            combine encryption, authentication, and storage analytics
            into a secure personal cloud environment.
          </p>

          <div className="grid md:grid-cols-3 gap-12 mt-16">

            <FeatureBlock
              icon={LockClosedIcon}
              title="Strong Encryption"
              text="Files are protected using modern encryption mechanisms ensuring data confidentiality."
            />

            <FeatureBlock
              icon={ShieldCheckIcon}
              title="Access Control"
              text="Users can only access files that belong to them."
            />

            <FeatureBlock
              icon={ChartBarIcon}
              title="Usage Monitoring"
              text="Track storage usage and file statistics through a dashboard."
            />

          </div>

        </div>

      </section>

      
      <section className="py-20 text-center">

        <h2 className="text-3xl font-bold text-gray-900">
          Start Using Your Private Cloud
        </h2>

        <p className="text-gray-600 mt-4">
          Create an account and begin securely managing your files.
        </p>

        <Link
          href="/register"
          className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-lg text-lg hover:bg-gray-800 transition"
        >
          Get Started
        </Link>

      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-600 border-t">
        © {new Date().getFullYear()} PrivateVault · Secure Private Cloud System
      </footer>

    </div>
  );
}



function Feature({ icon: Icon, title, text }) {
  return (
    <div className="flex items-start gap-3">

      <Icon className="w-6 h-6 text-black mt-1" />

      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="text-gray-600 text-sm">{text}</p>
      </div>

    </div>
  );
}



function FeatureBlock({ icon: Icon, title, text }) {
  return (
    <div className="text-center">

      <Icon className="w-10 h-10 mx-auto text-black" />

      <h3 className="text-xl font-semibold mt-4">
        {title}
      </h3>

      <p className="text-gray-600 mt-2">
        {text}
      </p>

    </div>
  );
}