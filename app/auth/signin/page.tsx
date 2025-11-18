'use client';
import { useState } from 'react';
import { signIn, getSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { FaEye, FaEyeSlash, FaEnvelope, FaLock, FaSignInAlt, FaUserPlus, FaGoogle } from 'react-icons/fa';
import Swal from 'sweetalert2';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        Swal.fire('Error', 'Invalid credentials', 'error');
      } else {
        const session = await getSession();
        Swal.fire('Success', 'Signed in successfully', 'success');
        if (session?.user?.id) {
          router.push(`/profile`);
        } else {
          router.push('/profile');
        }
      }
    } catch (error) {
      Swal.fire('Error', 'An error occurred during sign in', 'error');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="card bg-white w-full max-w-md shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-primary to-primary-focus p-6 text-center">
          <div className="flex justify-center items-center mb-2">
            <div className="bg-white p-3 rounded-full shadow-lg">
              <FaSignInAlt className="text-2xl text-primary" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
          <p className="text-primary-content opacity-90 mt-1">Sign in to your account</p>
        </div>

        <div className="card-body p-6">
          <form onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Email Address</span>
              </label>
              <div className="relative">
                <div className="absolute z-10 inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-gray-400" />
                </div>
                <input
                  type="email"
                  className="input input-bordered w-full pl-10 pr-4 py-3 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="form-control mb-6">
              <label className="label">
                <span className="label-text font-semibold text-gray-700">Password</span>
              </label>
              <div className="relative">
                <div className="absolute z-10 inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input input-bordered w-full pl-10 pr-12 py-3 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="form-control mb-4">
              <button
                type="submit"
                className="btn btn-primary w-full py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <span className="loading loading-spinner loading-sm mr-2"></span>
                    Signing In...
                  </span>
                ) : (
                  <span className="flex items-center justify-center">
                    <FaSignInAlt className="mr-2" />
                    Sign In
                  </span>
                )}
              </button>
            </div>
          </form>
          {/* Info Text */}
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-700 flex items-center justify-center">
              <FaUserPlus className="mr-2" />
              Just sign in with your email - we'll create an account automatically!
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}