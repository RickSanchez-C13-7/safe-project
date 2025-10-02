import React, { useState } from 'react';
import { Calendar, Clock, MessageSquare, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import OccasionSelector from './OccasionSelector';
import PartySizeSelector from './PartySizeSelector';

interface ReservationData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  specialRequests: string;
}

const EnhancedReservation = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    occasion: 'casual',
    specialRequests: '',
  });

  const totalSteps = 3;

  const updateField = (field: keyof ReservationData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.date || !formData.time) {
      toast.error('Bitte füllen Sie alle Pflichtfelder aus');
      return;
    }

    // Success!
    setStep(4); // Go to success screen
    toast.success('Reservierung erfolgreich! Wir freuen uns auf Ihren Besuch!');
  };

  const timeSlots = [
    '11:30', '12:00', '12:30', '13:00', '13:30',
    '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'
  ];

  return (
    <section id="reservation" className="w-full bg-gradient-to-br from-warm-gradient to-background py-12">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto max-w-4xl">
        <div className="text-center mb-12 glass-card-enhanced layered-card p-8">
          <div className="restaurant-chip mx-auto mb-4">
            <span>Tisch reservieren</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold leading-tight mb-4 text-primary">
            Ihr Platz wartet auf Sie
          </h2>
          <p className="text-lg text-muted-foreground">
            Buchen Sie in wenigen Schritten Ihren perfekten Tisch
          </p>
        </div>

        {/* Progress Indicator */}
        {step <= totalSteps && (
          <div className="mb-8 glass-card-enhanced layered-card p-6">
            <div className="flex justify-between items-center max-w-md mx-auto">
              {[1, 2, 3].map((s) => (
                <React.Fragment key={s}>
                  <div className="flex flex-col items-center">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300
                      ${step >= s ? 'bg-primary text-white shadow-glow' : 'bg-secondary text-muted-foreground'}
                    `}>
                      {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
                    </div>
                    <div className="text-xs mt-2 font-medium">
                      {s === 1 && 'Details'}
                      {s === 2 && 'Anlass'}
                      {s === 3 && 'Bestätigung'}
                    </div>
                  </div>
                  {s < 3 && (
                    <div className={`
                      flex-1 h-1 mx-2 rounded-full transition-all duration-300
                      ${step > s ? 'bg-primary' : 'bg-secondary'}
                    `} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        <div className="glass-card-enhanced layered-card p-6 sm:p-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Basic Information */}
            {step === 1 && (
              <div className="space-y-6 fade-in-up">
                <PartySizeSelector 
                  size={formData.guests}
                  onSizeChange={(size) => updateField('guests', size)}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Datum *
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => updateField('date', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      <Clock className="w-4 h-4 inline mr-2" />
                      Uhrzeit *
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => updateField('time', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      required
                    >
                      <option value="">Wählen Sie eine Zeit</option>
                      {timeSlots.map(time => (
                        <option key={time} value={time}>{time} Uhr</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Ihr Name"
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="ihre@email.de"
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+49 ..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Occasion & Preferences */}
            {step === 2 && (
              <div className="space-y-6 fade-in-up">
                <OccasionSelector
                  selected={formData.occasion}
                  onSelect={(occasion) => updateField('occasion', occasion)}
                />

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    <MessageSquare className="w-4 h-4 inline mr-2" />
                    Besondere Wünsche
                  </label>
                  <textarea
                    value={formData.specialRequests}
                    onChange={(e) => updateField('specialRequests', e.target.value)}
                    placeholder="Allergien, Sitzplatzwünsche, besondere Anlässe..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div className="space-y-6 fade-in-up">
                <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-6 space-y-4">
                  <h3 className="text-xl font-display font-bold text-primary mb-4">
                    Buchungsübersicht
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="text-sm text-muted-foreground">Datum</div>
                      <div className="font-semibold">
                        {new Date(formData.date).toLocaleDateString('de-DE', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="text-sm text-muted-foreground">Uhrzeit</div>
                      <div className="font-semibold">{formData.time} Uhr</div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="text-sm text-muted-foreground">Gäste</div>
                      <div className="font-semibold">
                        {formData.guests} {formData.guests === 1 ? 'Person' : 'Personen'}
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="text-sm text-muted-foreground">Anlass</div>
                      <div className="font-semibold capitalize">{formData.occasion.replace('-', ' ')}</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="text-sm text-muted-foreground mb-1">Kontakt</div>
                    <div className="font-semibold">{formData.name}</div>
                    <div className="text-sm text-muted-foreground">{formData.email}</div>
                    {formData.phone && <div className="text-sm text-muted-foreground">{formData.phone}</div>}
                  </div>

                  {formData.specialRequests && (
                    <div className="pt-4 border-t border-border">
                      <div className="text-sm text-muted-foreground mb-1">Besondere Wünsche</div>
                      <div className="text-sm">{formData.specialRequests}</div>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
                  <p className="text-sm text-center">
                    ✅ Sie erhalten eine Bestätigungs-E-Mail mit allen Details
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Success */}
            {step === 4 && (
              <div className="text-center py-12 space-y-6 fade-in-up">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto pulse-glow">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
                
                <div>
                  <h3 className="text-3xl font-display font-bold text-primary mb-2">
                    Reservierung bestätigt!
                  </h3>
                  <p className="text-lg text-muted-foreground">
                    Wir freuen uns auf Ihren Besuch am{' '}
                    {new Date(formData.date).toLocaleDateString('de-DE')} um {formData.time} Uhr
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    className="button-primary button-magnetic inline-flex items-center"
                    onClick={() => window.location.reload()}
                  >
                    Weitere Reservierung
                  </button>
                  <p className="text-sm text-muted-foreground">
                    Bestätigung wurde an {formData.email} gesendet
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            {step <= totalSteps && (
              <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all duration-300 inline-flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Zurück
                  </button>
                ) : (
                  <div />
                )}

                {step < totalSteps ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="button-primary button-magnetic inline-flex items-center gap-2"
                  >
                    Weiter
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : step === totalSteps && (
                  <button
                    type="submit"
                    className="button-primary button-magnetic inline-flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Reservierung absenden
                  </button>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default EnhancedReservation;
