import { motion } from 'framer-motion'
import { useState } from 'react'
import SEO from '../components/SEO'
import { ChevronRight, ChevronLeft, Check, Upload } from 'lucide-react'

const Admissions = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    studentFirstName: '',
    studentLastName: '',
    dateOfBirth: '',
    grade: '',
    guardianName: '',
    guardianEmail: '',
    guardianPhone: '',
    previousSchool: '',
    address: '',
  })

  const steps = ['Student Info', 'Guardian Info', 'Previous School', 'Documents']

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const nextStep = () => currentStep < 4 && setCurrentStep(currentStep + 1)
  const prevStep = () => currentStep > 1 && setCurrentStep(currentStep - 1)

  return (
    <>
      <SEO title="Admissions - International School of Studies" />
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 md:py-28">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Apply for Admission</h1>
            <p className="text-xl text-gray-200">Start your child's journey to excellence</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-custom max-w-3xl">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-between">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      currentStep > i + 1 ? 'bg-green-500 text-white' : 
                      currentStep === i + 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {currentStep > i + 1 ? <Check size={20} /> : i + 1}
                    </div>
                    <span className="text-xs mt-2 text-gray-600">{step}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`h-1 flex-1 mx-2 ${currentStep > i + 1 ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="card p-8">
            {currentStep === 1 && (
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold mb-6">Student Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <input name="studentFirstName" value={formData.studentFirstName} onChange={handleChange} className="input-field" placeholder="First Name *" required />
                  <input name="studentLastName" value={formData.studentLastName} onChange={handleChange} className="input-field" placeholder="Last Name *" required />
                </div>
                <input name="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleChange} className="input-field" required />
                <select name="grade" value={formData.grade} onChange={handleChange} className="input-field" required>
                  <option value="">Select Grade *</option>
                  <option value="grade1">Grade 1</option>
                  <option value="grade2">Grade 2</option>
                  <option value="olevels">O Levels</option>
                  <option value="alevels">A Levels</option>
                </select>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold mb-6">Guardian Information</h3>
                <input name="guardianName" value={formData.guardianName} onChange={handleChange} className="input-field" placeholder="Guardian Full Name *" required />
                <input name="guardianEmail" type="email" value={formData.guardianEmail} onChange={handleChange} className="input-field" placeholder="Email Address *" required />
                <input name="guardianPhone" type="tel" value={formData.guardianPhone} onChange={handleChange} className="input-field" placeholder="Phone Number *" required />
                <textarea name="address" value={formData.address} onChange={handleChange} className="input-field" rows="3" placeholder="Address *" required></textarea>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold mb-6">Previous School</h3>
                <input name="previousSchool" value={formData.previousSchool} onChange={handleChange} className="input-field" placeholder="Previous School Name" />
                <textarea className="input-field" rows="4" placeholder="Additional Information (Optional)"></textarea>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold mb-6">Upload Documents</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload size={48} className="text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">Birth Certificate, Previous Report Card, Passport Photo</p>
                  <button className="btn-secondary">Choose Files</button>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              <button onClick={prevStep} disabled={currentStep === 1} className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed">
                <ChevronLeft size={20} className="inline mr-1" /> Previous
              </button>
              {currentStep < 4 ? (
                <button onClick={nextStep} className="btn-primary">
                  Next <ChevronRight size={20} className="inline ml-1" />
                </button>
              ) : (
                <button className="btn-primary">Submit Application</button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Admissions
