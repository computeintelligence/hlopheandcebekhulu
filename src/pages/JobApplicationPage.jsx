import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import { Briefcase, Upload, Send, CheckCircle2, User, Mail, Phone, FileText, Linkedin, Clock, AlertCircle, Loader2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/Button';
import { useToast } from '@/components/ui/use-toast';

const JobApplicationPage = () => {
  const { toast } = useToast();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    linkedin: '',
    coverLetter: '',
    additionalNotes: ''
  });

  // Validation Errors State
  const [errors, setErrors] = useState({});

  // Check for success param in URL
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    if (searchParams.get('success') === 'true') {
      setIsSuccess(true);
      toast({
        title: "Application Received!",
        description: "We've received your application and will review it shortly.",
        variant: "default",
        className: "bg-green-600 text-white border-green-700"
      });
    }
  }, [location, toast]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;

    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.position) newErrors.position = "Please select a position";
    if (!formData.experience) newErrors.experience = "Years of experience is required";
    if (!formData.coverLetter.trim()) newErrors.coverLetter = "Cover letter is required";

    // File validation is handled by the required attribute on the input, 
    // but we can add a check here if we were using a controlled file input.
    // Since we're using native form submission for the file, the 'required' attribute handles it well.

    return newErrors;
  };

  const handleSubmit = (e) => {
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      e.preventDefault(); // Prevent form submission
      setErrors(validationErrors);
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form before submitting.",
        variant: "destructive"
      });
      return;
    }

    // If valid, allow the native form submission to proceed
    setIsSubmitting(true);
    // The form will now submit to FormSubmit.co and redirect back to ?success=true
  };

  if (isSuccess) {
    return (
      <>
        <Helmet>
          <title>Application Submitted - H&C Trading Enterprise</title>
        </Helmet>
        <PageHeader 
          title="Application Received" 
          subtitle="Thank you for your interest in joining our team"
          image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
        />
        <div className="min-h-[50vh] flex items-center justify-center bg-[#F4F6F7] py-20 px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-xl shadow-xl text-center max-w-lg w-full border-t-4 border-green-500"
          >
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-3xl font-bold text-[#1a2332] mb-4">Thank You!</h2>
            <p className="text-gray-600 mb-8">
              Your application has been successfully submitted. Our HR team will review your details and get back to you if your profile matches our requirements.
            </p>
            <Link to="/">
              <Button variant="primary">Return Home</Button>
            </Link>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Careers - H&C Trading Enterprise</title>
        <meta name="description" content="Join our growing team at H&C Trading Enterprise. Apply now for open positions." />
      </Helmet>

      <PageHeader 
        title="Join Our Team" 
        subtitle="Build your career with a company dedicated to excellence and innovation"
        image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
      />

      <div className="bg-[#F4F6F7] min-h-screen py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-xl overflow-hidden"
          >
            <div className="bg-[#1a2332] p-8 text-white border-b-4 border-[#d4a574]">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Briefcase className="text-[#d4a574]" /> Job Application Form
              </h2>
              <p className="text-gray-400 mt-2">Please complete the form below to apply for a position.</p>
            </div>

            <div className="p-8 md:p-10">
              <form 
                action="https://formsubmit.co/admin@hlopheandcebekhulu.co.za" 
                method="POST" 
                encType="multipart/form-data"
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                {/* Hidden Fields for FormSubmit Configuration */}
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value={`${window.location.origin}/jobs?success=true`} />
                <input type="hidden" name="_subject" value={`New Job Application: ${formData.position || 'General'}`} />
                <input type="hidden" name="_template" value="table" />

                {/* Personal Information Section */}
                <div>
                  <h3 className="text-lg font-semibold text-[#1a2332] mb-4 flex items-center gap-2 border-b pb-2">
                    <User size={18} className="text-[#d4a574]" /> Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Full Name *</label>
                      <div className="relative">
                        <User size={18} className="absolute left-3 top-3 text-gray-400" />
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all ${errors.fullName ? 'border-red-500' : 'border-gray-200'}`}
                          placeholder="John Doe"
                        />
                      </div>
                      {errors.fullName && <p className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertCircle size={12}/> {errors.fullName}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Email Address *</label>
                      <div className="relative">
                        <Mail size={18} className="absolute left-3 top-3 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
                          placeholder="john@example.com"
                        />
                      </div>
                      {errors.email && <p className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertCircle size={12}/> {errors.email}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Phone Number *</label>
                      <div className="relative">
                        <Phone size={18} className="absolute left-3 top-3 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all ${errors.phone ? 'border-red-500' : 'border-gray-200'}`}
                          placeholder="+27 12 345 6789"
                        />
                      </div>
                      {errors.phone && <p className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertCircle size={12}/> {errors.phone}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">LinkedIn Profile (Optional)</label>
                      <div className="relative">
                        <Linkedin size={18} className="absolute left-3 top-3 text-gray-400" />
                        <input
                          type="url"
                          name="linkedin"
                          value={formData.linkedin}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all"
                          placeholder="https://linkedin.com/in/..."
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Professional Details Section */}
                <div>
                  <h3 className="text-lg font-semibold text-[#1a2332] mb-4 flex items-center gap-2 border-b pb-2">
                    <Briefcase size={18} className="text-[#d4a574]" /> Professional Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Position Applied For *</label>
                      <select
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all ${errors.position ? 'border-red-500' : 'border-gray-200'}`}
                      >
                        <option value="">Select a position</option>
                        <option value="Construction Manager">Construction Manager</option>
                        <option value="Site Supervisor">Site Supervisor</option>
                        <option value="Construction Worker">Construction Worker</option>
                        <option value="Heavy Equipment Operator">Heavy Equipment Operator</option>
                        <option value="Safety Officer">Safety Officer</option>
                        <option value="Electrician">Electrician</option>
                        <option value="Plumber">Plumber</option>
                        <option value="Carpenter">Carpenter</option>
                        <option value="Administrative Assistant">Administrative Assistant</option>
                        <option value="Office Manager">Office Manager</option>
                        <option value="Human Resources Officer">Human Resources Officer</option>
                        <option value="Accountant">Accountant</option>
                        <option value="Data Entry Clerk">Data Entry Clerk</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.position && <p className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertCircle size={12}/> {errors.position}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Years of Experience *</label>
                      <div className="relative">
                        <Clock size={18} className="absolute left-3 top-3 text-gray-400" />
                        <input
                          type="number"
                          name="experience"
                          min="0"
                          value={formData.experience}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all ${errors.experience ? 'border-red-500' : 'border-gray-200'}`}
                          placeholder="e.g. 3"
                        />
                      </div>
                      {errors.experience && <p className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertCircle size={12}/> {errors.experience}</p>}
                    </div>
                  </div>
                </div>

                {/* Documents & Additional Info */}
                <div>
                  <h3 className="text-lg font-semibold text-[#1a2332] mb-4 flex items-center gap-2 border-b pb-2">
                    <FileText size={18} className="text-[#d4a574]" /> Documents & Additional Info
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Resume/CV Upload *</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:bg-gray-50 transition-colors text-center cursor-pointer relative">
                        <input 
                          type="file" 
                          name="resume" 
                          accept=".pdf,.doc,.docx"
                          required
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                        <p className="text-sm text-gray-600 font-medium">Click to upload or drag and drop</p>
                        <p className="text-xs text-gray-400 mt-1">PDF, DOC, or DOCX (Max 5MB)</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Cover Letter *</label>
                      <textarea
                        name="coverLetter"
                        value={formData.coverLetter}
                        onChange={handleChange}
                        rows={5}
                        className={`w-full px-4 py-3 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all resize-none ${errors.coverLetter ? 'border-red-500' : 'border-gray-200'}`}
                        placeholder="Tell us why you're a great fit for this role..."
                      ></textarea>
                      {errors.coverLetter && <p className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertCircle size={12}/> {errors.coverLetter}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Additional Message/Notes (Optional)</label>
                      <textarea
                        name="additionalNotes"
                        value={formData.additionalNotes}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-transparent outline-none transition-all resize-none"
                        placeholder="Any other details you'd like to share..."
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full text-lg py-4 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <Send size={20} />
                      </>
                    )}
                  </Button>
                  <p className="text-center text-xs text-gray-500 mt-4">
                    By submitting this form, you agree to the processing of your personal data for recruitment purposes.
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default JobApplicationPage;