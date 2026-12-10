
export default function SupportPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-sm">

        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          Shom1 Support Center
        </h1>

        <p className="mb-8 text-gray-600">
          Welcome to Shom1 Support. We are here to
          help you with any questions or problems
          related to our application.
        </p>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">
            1. Account and Login Issues
          </h2>
          <p className="text-gray-600">
            If you are having trouble signing in
            with your Google account, make sure
            you are using a valid Google account
            and try signing in again.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">
            2. Privacy and Security
          </h2>
          <p className="text-gray-600">
            We respect your privacy and take
            reasonable steps to protect your
            personal information.
          </p>
        
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">
            3. Frequently Asked Questions
          </h2>

          <div className="mb-4">
            <h3 className="font-medium">
              How do I create an account?
            </h3>
            <p className="text-gray-600">
              Click the Google Sign-In button and
              select your Google account.
            </p>
          </div>

          <div className="mb-4">
            <h3 className="font-medium">
              Does Shom1 store my Google password?
            </h3>
            <p className="text-gray-600">
              No. Google handles authentication.
              We do not receive your Google password.
            </p>
          </div>

          <div>
            <h3 className="font-medium">
              How can I contact support?
            </h3>
            <p className="text-gray-600">
              Send us an email using the contact
              information below.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">
            4. Contact Support
          </h2>

          <p className="mb-2 text-gray-600">
            If you need additional assistance,
            contact our support team.
          </p>

          <a
            href="mailto:YOUR-SUPPORT-EMAIL"
            className="font-medium text-blue-600 hover:underline"
          >
            YOUR-SUPPORT-EMAIL
          </a>
        </section>

        <section className="border-t pt-6">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Shom1.
            All rights reserved.
          </p>
        </section>

      </div>
    </main>
  );
}
