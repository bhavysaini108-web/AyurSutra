interface WelcomeHeroProps {
  userName: string;
  todaySessions: number;
  activePatients: number;
}

export default function WelcomeHero({ userName, todaySessions, activePatients }: WelcomeHeroProps) {
  return (
    <div className="hero-gradient rounded-xl p-6 mb-8 fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="welcome-heading">
            Welcome back, {userName}
          </h2>
          <p className="text-muted-foreground" data-testid="welcome-summary">
            Today you have {todaySessions} scheduled sessions and 3 pending consultations.
          </p>
        </div>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary" data-testid="today-sessions-count">
              {todaySessions}
            </div>
            <div className="text-sm text-muted-foreground">Today's Sessions</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent" data-testid="active-patients-count">
              {activePatients}
            </div>
            <div className="text-sm text-muted-foreground">Active Patients</div>
          </div>
        </div>
      </div>
    </div>
  );
}
