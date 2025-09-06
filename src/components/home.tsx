import React from "react";
import { Home as HomeIcon, Users, Calendar, Bell, User } from "lucide-react";
import DailyChallenge from "./DailyChallenge";
import GroupList from "./GroupList";
import SocialFeed from "./SocialFeed";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold text-primary">ChallengeApp</h1>
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Bell size={20} className="text-gray-600" />
          </button>
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white">
            <User size={16} />
          </div>
        </div>
      </header>

      {/* Main Content - Scrollable */}
      <main className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {/* Daily Challenge Section */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold">Today's Challenge</h2>
            <button className="text-sm text-primary font-medium">
              View All
            </button>
          </div>
          <DailyChallenge />
        </section>

        {/* Groups Section */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold">Your Groups</h2>
            <button className="text-sm text-primary font-medium">
              View All
            </button>
          </div>
          <GroupList />
        </section>

        {/* Social Feed Section */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold">Social Feed</h2>
            <button className="text-sm text-primary font-medium">
              Refresh
            </button>
          </div>
          <SocialFeed />
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="sticky bottom-0 bg-white border-t border-gray-200 flex justify-around items-center py-3">
        <button className="flex flex-col items-center justify-center text-primary">
          <HomeIcon size={20} />
          <span className="text-xs mt-1">Home</span>
        </button>
        <button className="flex flex-col items-center justify-center text-gray-500 hover:text-primary">
          <Calendar size={20} />
          <span className="text-xs mt-1">Challenges</span>
        </button>
        <button className="flex flex-col items-center justify-center text-gray-500 hover:text-primary">
          <Users size={20} />
          <span className="text-xs mt-1">Groups</span>
        </button>
        <button className="flex flex-col items-center justify-center text-gray-500 hover:text-primary">
          <User size={20} />
          <span className="text-xs mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
};

export default Home;
