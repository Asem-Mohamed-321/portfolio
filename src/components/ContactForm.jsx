import React from 'react';
import { useForm, ValidationError } from '@formspree/react';

export const ContactForm = () => {
  const [state, handleSubmit] = useForm("xanpwnjp");

  if (state.succeeded) {
    return <p className="text-center mt-10 text-green-600">Thanks for joining!</p>;
  }

  return (
    <div className=" flex items-start justify-center pt-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-3xl py-6 sm:p-6 rounded">
        
        {/* Email Field */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <label htmlFor="email" className="w-36 text-nowrap text-center sm:text-right font-medium">
            Your Email Address:
          </label>
          <div className="flex-1">
            <input
              id="email"
              type="email"
              name="email"
              className="w-full dark:border dark:border-gray-300 border-gray-500 border-2 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <ValidationError prefix="Email" field="email" errors={state.errors} />
          </div>
        </div>

        {/* Message Field */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
          <label htmlFor="message" className="w-36 text-center sm:text-right font-medium pt-2">
            Email Body:
          </label>
          <div className="flex-1 w-full">
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full dark:border dark:border-gray-300 border-gray-500 border-2 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <ValidationError prefix="Message" field="message" errors={state.errors} />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={state.submitting}
            className="bg-blue-800 hover:bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};
