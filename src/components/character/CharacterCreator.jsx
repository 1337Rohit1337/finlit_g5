import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useCharacter } from './CharacterContext'
import CharacterPreview from './CharacterPreview'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import WelcomeModal from '../modals/WelcomeModal'; // Add this import





const CharacterCreator = () => {
  const navigate = useNavigate()
  const { character, updateCharacter, equippedItems, accessories, updateAccessories} = useCharacter()
  
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);
  const [userInfo, setUserInfo] = useState(null);
  
  const [currentStep, setCurrentStep] = useState(0)
  const [tempCharacter, setTempCharacter] = useState(character)
  const [tempAccessories, setTempAccessories] = useState(accessories)

  const handleWelcomeComplete = (info) => {
  setUserInfo(info);
  setShowWelcomeModal(false);
  localStorage.setItem('userInfo', JSON.stringify(info));
};

// Add navigation to home after character creation:
const handleFinishCreation = () => {
  navigate('/home'); // Navigate to games menu after character creation
};

  const steps = [
    {
      title: "Choose Your Look",
      subtitle: "Pick your basic appearance",
      component: "appearance"
    },
    {
      title: "Select Body Type",
      subtitle: "Choose your character's build",
      component: "body"
    },
      {
    title: "Add Accessories", // NEW STEP
    subtitle: "Customize with glasses, jewelry & more",
    component: "accessories"
  },
    {
      title: "Final Review",
      subtitle: "Review your character",
      component: "review"
    }
  ]

  const skinTones = [
    { name: 'Light', color: '#FDBCB4' },
    { name: 'Medium', color: '#F5DEB3' },
    { name: 'Tan', color: '#DEB887' },
    { name: 'Dark', color: '#D2691E' },
    { name: 'Deep', color: '#8B4513' }
  ]

  const hairColors = [
    { name: 'Blonde', color: '#FFD700' },
    { name: 'Brown', color: '#8B4513' },
    { name: 'Black', color: '#2F1B14' },
    { name: 'Red', color: '#B22222' },
    { name: 'Gray', color: '#808080' }
  ]

  const eyeColors = [
    { name: 'Brown', color: '#654321' },
    { name: 'Blue', color: '#4169E1' },
    { name: 'Green', color: '#228B22' },
    { name: 'Hazel', color: '#8E7618' },
    { name: 'Gray', color: '#708090' }
  ]

  const hairStyles = [
    { id: 'short', name: 'Short'    },
    { id: 'long', name: 'Long' },
    { id: 'curly', name: 'Curly' },
    { id: 'spiky', name: 'Spiky' },
    { id: 'bald', name: 'Bald' }
  ]

  const bodyTypes = [
    { id: 'thin', name: 'Slim', description: 'Lean and athletic' },
    { id: 'medium', name: 'Average', description: 'Balanced build' },
    { id: 'wide', name: 'Broad', description: 'Strong and sturdy' }
  ]

  const faceTypes = [
    { id: 'round', name: 'Round' },
    { id: 'oval', name: 'Oval' },
    { id: 'square', name: 'Square' }
  ]

  const accessoryOptions = {
  glasses: [
    { id: null, name: 'None' },
    { id: 'clear', name: 'Clear Glasses' },
    { id: 'sunglasses', name: 'Sunglasses' }
  ],
  earrings: [
    { id: false, name: 'None' },
    { id: true, name: 'Stud Earrings' }
  ],
  
  necklace: [
    { id: false, name: 'None' },
    { id: true, name: 'Chain Necklace' }
  ],
  
  watch: [
    { id: false, name: 'None' },
    { id: true, name: 'Wrist Watch' }
  ],
  
  hairAccessory: [
    { id: null, name: 'None' },
    { id: 'headband', name: 'Headband' },
    { id: 'bow', name: 'Hair Bow' },
    { id: 'clip', name: 'Hair Clip' }
  ],
  
  facialHair: [
    { id: null, name: 'None' },
    { id: 'mustache', name: 'Mustache' },
    { id: 'goatee', name: 'Goatee' },
    { id: 'beard', name: 'Full Beard' }
  ]
}

const accessoryColors = {
  glasses: ['#2F2F2F', '#8B4513', '#4169E1', '#DC143C'],
  earrings: ['#FFD700', '#C0C0C0', '#FF69B4', '#32CD32'],
  necklace: ['#C0C0C0', '#FFD700', '#4169E1', '#8B008B'],
  watch: ['#2F2F2F', '#8B4513', '#4169E1', '#C0C0C0'],
  hairAccessory: ['#FF69B4', '#FF0000', '#0000FF', '#32CD32'],
  facialHair: ['#8B4513', '#2F1B14', '#D2691E', '#000000']
}

  const updateTempCharacter = (updates) => {
    setTempCharacter(prev => ({ ...prev, ...updates }))
  }

  
const updateTempAccessories = (updates) => {
  console.log('Updating accessories:', updates) // ADD THIS
  setTempAccessories(prev => {
    const newAccessories = { ...prev, ...updates }
    console.log('New accessories state:', newAccessories) // ADD THIS
    return newAccessories
  })
}
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Save character and navigate to game
      updateCharacter(tempCharacter)
      updateAccessories(tempAccessories)
      navigate('/barter-system')
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const ColorSelector = ({ colors, selectedColor, onSelect, title }) => (
    <div className="mb-6">
      <h4 className="font-semibold mb-3 text-gray-700">{title}</h4>
      <div className="flex flex-wrap gap-3">
        {colors.map((colorOption) => (
          <button
            key={colorOption.name}
            onClick={() => onSelect(colorOption.color)}
            className={`w-12 h-12 rounded-full border-4 transition-all ${
              selectedColor === colorOption.color 
                ? 'border-purple-500 scale-110' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            style={{ backgroundColor: colorOption.color }}
            title={colorOption.name}
          />
        ))}
      </div>
    </div>
  )

  const OptionSelector = ({ options, selectedOption, onSelect, title }) => (
    <div className="mb-6">
      <h4 className="font-semibold mb-3 text-gray-700">{title}</h4>
      <div className="grid grid-cols-2 gap-3">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className={`p-3 rounded-lg border-2 transition-all ${
              selectedOption === option.id
                ? 'border-purple-500 bg-purple-50 text-purple-700'
                : 'border-gray-300 hover:border-gray-400 bg-white'
            }`}
          >
            <div className="font-medium">{option.name}</div>
            {option.description && (
              <div className="text-sm text-gray-500">{option.description}</div>
            )}
          </button>
        ))}
      </div>
    </div>
  )

  const renderStepContent = () => {
    switch (steps[currentStep].component) {
      case 'appearance':
        return (
          <div className="space-y-6">
            <ColorSelector
              colors={skinTones}
              selectedColor={tempCharacter.skinTone}
              onSelect={(color) => updateTempCharacter({ skinTone: color })}
              title="Skin Tone"
            />
            
            <ColorSelector
              colors={hairColors}
              selectedColor={tempCharacter.hairColor}
              onSelect={(color) => updateTempCharacter({ hairColor: color })}
              title="Hair Color"
            />
            
            <ColorSelector
              colors={eyeColors}
              selectedColor={tempCharacter.eyeColor}
              onSelect={(color) => updateTempCharacter({ eyeColor: color })}
              title="Eye Color"
            />
            
            <OptionSelector
              options={hairStyles}
              selectedOption={tempCharacter.hairStyle}
              onSelect={(style) => updateTempCharacter({ hairStyle: style })}
              title="Hair Style"
            />
            
            <OptionSelector
              options={faceTypes}
              selectedOption={tempCharacter.faceType}
              onSelect={(face) => updateTempCharacter({ faceType: face })}
              title="Face Shape"
            />
          </div>
        )

      case 'body':
        return (
          <div className="space-y-6">
            <OptionSelector
              options={bodyTypes}
              selectedOption={tempCharacter.bodyType}
              onSelect={(body) => updateTempCharacter({ bodyType: body })}
              title="Body Type"
            />
          </div>
        )

      case 'accessories':
      return (
        <div className="space-y-6">
          {/* Glasses */}
          <div>
  <h4 className="font-semibold mb-3 text-gray-700">👓 Eyewear</h4>
  <OptionSelector
    options={accessoryOptions.glasses}
    selectedOption={tempAccessories.glasses ? (tempAccessories.lensType || 'clear') : null}
    onSelect={(glassesType) => {
      if (glassesType === null) {
        updateTempAccessories({ glasses: false, lensType: 'clear' })
      } else {
        updateTempAccessories({ 
          glasses: true, 
          lensType: glassesType === 'sunglasses' ? 'sunglasses' : 'clear' 
        })
      }
    }}
    title=""
  />
  {tempAccessories.glasses && (
    <div className="mt-3">
      <h5 className="font-medium mb-2 text-gray-600">Frame Color</h5>
      <div className="flex gap-2">
        {accessoryColors.glasses.map(color => (
          <button
            key={color}
            onClick={() => updateTempAccessories({ glassesColor: color })}
            className={`w-8 h-8 rounded-full border-2 ${
              tempAccessories.glassesColor === color ? 'border-purple-500' : 'border-gray-300'
            }`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  )}
</div>

          {/* Earrings */}
          <div>
            <h4 className="font-semibold mb-3 text-gray-700">💎 Earrings</h4>
            <OptionSelector
              options={accessoryOptions.earrings}
              selectedOption={tempAccessories.earrings}
              onSelect={(earrings) => updateTempAccessories({ earrings })}
              title=""
            />
            {tempAccessories.earrings && (
              <div className="mt-3">
                <h5 className="font-medium mb-2 text-gray-600">Earring Color</h5>
                <div className="flex gap-2">
                  {accessoryColors.earrings.map(color => (
                    <button
                      key={color}
                      onClick={() => updateTempAccessories({ earringColor: color })}
                      className={`w-8 h-8 rounded-full border-2 ${
                        tempAccessories.earringColor === color ? 'border-purple-500' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Necklace */}
          <div>
            <h4 className="font-semibold mb-3 text-gray-700">📿 Necklace</h4>
            <OptionSelector
              options={accessoryOptions.necklace}
              selectedOption={tempAccessories.necklace}
              onSelect={(necklace) => updateTempAccessories({ necklace })}
              title=""
            />
            {tempAccessories.necklace && (
              <div className="mt-3">
                <h5 className="font-medium mb-2 text-gray-600">Chain Color</h5>
                <div className="flex gap-2">
                  {accessoryColors.necklace.map(color => (
                    <button
                      key={color}
                      onClick={() => updateTempAccessories({ necklaceColor: color })}
                      className={`w-8 h-8 rounded-full border-2 ${
                        tempAccessories.necklaceColor === color ? 'border-purple-500' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Hair Accessories */}
          <div>
            <h4 className="font-semibold mb-3 text-gray-700">🎀 Hair Accessories</h4>
            <OptionSelector
              options={accessoryOptions.hairAccessory}
              selectedOption={tempAccessories.hairAccessory}
              onSelect={(hairAccessory) => updateTempAccessories({ hairAccessory })}
              title=""
            />
            {tempAccessories.hairAccessory && (
              <div className="mt-3">
                <h5 className="font-medium mb-2 text-gray-600">Accessory Color</h5>
                <div className="flex gap-2">
                  {accessoryColors.hairAccessory.map(color => (
                    <button
                      key={color}
                      onClick={() => updateTempAccessories({ hairAccessoryColor: color })}
                      className={`w-8 h-8 rounded-full border-2 ${
                        tempAccessories.hairAccessoryColor === color ? 'border-purple-500' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Facial Hair */}
          <div>
            <h4 className="font-semibold mb-3 text-gray-700">🧔 Facial Hair</h4>
            <OptionSelector
              options={accessoryOptions.facialHair}
              selectedOption={tempAccessories.facialHair}
              onSelect={(facialHair) => updateTempAccessories({ facialHair })}
              title=""
            />
            {tempAccessories.facialHair && (
              <div className="mt-3">
                <h5 className="font-medium mb-2 text-gray-600">Hair Color</h5>
                <div className="flex gap-2">
                  {accessoryColors.facialHair.map(color => (
                    <button
                      key={color}
                      onClick={() => updateTempAccessories({ facialHairColor: color })}
                      className={`w-8 h-8 rounded-full border-2 ${
                        tempAccessories.facialHairColor === color ? 'border-purple-500' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )  

      case 'review':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h4 className="text-xl font-bold text-gray-800 mb-4">
                Your Character is Ready! 🎉
              </h4>
              <p className="text-gray-600 mb-6">
                You can customize your outfit and accessories by earning points in the game!
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <h5 className="font-semibold mb-3">Character Summary:</h5>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>Skin: {skinTones.find(s => s.color === tempCharacter.skinTone)?.name}</div>
                <div>Hair: {hairColors.find(h => h.color === tempCharacter.hairColor)?.name}</div>
                <div>Eyes: {eyeColors.find(e => e.color === tempCharacter.eyeColor)?.name}</div>
                <div>Hair Style: {hairStyles.find(h => h.id === tempCharacter.hairStyle)?.name}</div>
                <div>Face: {faceTypes.find(f => f.id === tempCharacter.faceType)?.name}</div>
                <div>Body: {bodyTypes.find(b => b.id === tempCharacter.bodyType)?.name}</div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

return (
  <div>
    {/* Welcome Modal */}
    <WelcomeModal 
      isOpen={showWelcomeModal} 
      onComplete={handleWelcomeComplete}
    />
    
    {/* Character Creator Content - Only show when modal is closed */}
    {!showWelcomeModal && (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-pink-50 flex items-center justify-center p-4">
        <div className="max-w-6xl w-full">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Welcome, {userInfo?.name}! 👋
            </h1>
            <p className="text-gray-600 mt-2">Design your trading avatar!</p>
          </motion.div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index <= currentStep
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {index + 1}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-4 ${
                        index < currentStep ? 'bg-purple-600' : 'bg-gray-300'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-gray-800">{steps[currentStep].title}</h2>
              <p className="text-gray-600">{steps[currentStep].subtitle}</p>
            </div>
          </div>

          {/* Main Content - Changed to 50-50 layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side: Customization Panel */}
            <div className="space-y-4">
              <Card className={`p-4 bg-gradient-to-br ${steps[currentStep].colorFrom || 'from-purple-100'} ${steps[currentStep].colorTo || 'to-purple-50'}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-purple-700">🎯 {steps[currentStep].title}</h3>
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    #{currentStep + 1} / {steps.length}
                  </div>
                </div>
                <div className="mt-2 text-purple-900/80">{steps[currentStep].subtitle}</div>
              </Card>

              <Card className="h-full">
                <CardContent className="p-6">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {renderStepContent()}
                  </motion.div>
                </CardContent>
              </Card>
            </div>

            {/* Right Side: Character Preview - Now Much Bigger */}
            <div className="space-y-4">
              <Card className="h-full">
                <CardContent className="p-6 h-full flex flex-col">
                  <h3 className="font-bold text-center mb-4 text-xl">Character Preview</h3>
                  
                  {/* Large Character Preview */}
                  <div className="flex-1 flex items-center justify-center">
                    <CharacterPreview
                      character={tempCharacter}
                      equippedItems={equippedItems}
                      accessories={tempAccessories}
                      animationState="idle"
                      size={{ width: 400, height: 500 }}
                      showControls={true}
                    />
                  </div>
                  
                  {/* Character Stats/Info */}
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-3 text-center">Character Summary</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="space-y-2">
                        <div><strong>Skin:</strong> {skinTones.find(s => s.color === tempCharacter.skinTone)?.name || 'Custom'}</div>
                        <div><strong>Hair:</strong> {hairColors.find(h => h.color === tempCharacter.hairColor)?.name || 'Custom'}</div>
                        <div><strong>Eyes:</strong> {eyeColors.find(e => e.color === tempCharacter.eyeColor)?.name || 'Custom'}</div>
                      </div>
                      <div className="space-y-2">
                        <div><strong>Hair Style:</strong> {hairStyles.find(h => h.id === tempCharacter.hairStyle)?.name || 'Custom'}</div>
                        <div><strong>Face:</strong> {faceTypes.find(f => f.id === tempCharacter.faceType)?.name || 'Custom'}</div>
                        <div><strong>Body:</strong> {bodyTypes.find(b => b.id === tempCharacter.bodyType)?.name || 'Custom'}</div>
                      </div>
                    </div>
                    
                    {/* Accessories Summary */}
                    {(tempAccessories.glasses || tempAccessories.earrings || tempAccessories.necklace || tempAccessories.hairAccessory || tempAccessories.facialHair) && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <h5 className="font-medium mb-2">Accessories:</h5>
                        <div className="flex flex-wrap gap-2">
                          {tempAccessories.glasses && (
                            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                              👓 {tempAccessories.lensType === 'sunglasses' ? 'Sunglasses' : 'Glasses'}
                            </span>
                          )}
                          {tempAccessories.earrings && (
                            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">💎 Earrings</span>
                          )}
                          {tempAccessories.necklace && (
                            <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">📿 Necklace</span>
                          )}
                          {tempAccessories.hairAccessory && (
                            <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded-full text-xs">
                              🎀 {tempAccessories.hairAccessory.charAt(0).toUpperCase() + tempAccessories.hairAccessory.slice(1)}
                            </span>
                          )}
                          {tempAccessories.facialHair && (
                            <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs">
                              🧔 {tempAccessories.facialHair.charAt(0).toUpperCase() + tempAccessories.facialHair.slice(1)}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              variant="outline"
              className="px-8"
            >
              Previous
            </Button>
            
            <Button
              onClick={currentStep === steps.length - 1 ? handleFinishCreation : handleNext}
              className="px-8 bg-purple-600 hover:bg-purple-700"
            >
              {currentStep === steps.length - 1 ? 'Continue to Games! 🎮' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    )}
  </div>
)}

export default CharacterCreator