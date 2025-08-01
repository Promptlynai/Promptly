import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Share2, Bookmark, Filter, Search, Plus, Trophy, Flame } from 'lucide-react';

interface Post {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  type: 'discussion' | 'prompt_share' | 'challenge' | 'question';
  tags: string[];
  likes: number;
  replies: number;
  timeAgo: string;
  isLiked: boolean;
  isBookmarked: boolean;
}

export const CommunityHub: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const mockPosts: Post[] = [
    {
      id: '1',
      author: 'Sarah Chen',
      avatar: '👩‍💻',
      title: 'Amazing prompt for generating marketing copy',
      content: 'I\'ve been experimenting with this prompt structure for creating marketing copy and the results are incredible! Here\'s what I use: "You are a senior copywriter at a top advertising agency. Create compelling marketing copy for [product] targeting [audience]. Focus on [key benefit] and use a [tone] tone. Include a strong call-to-action."',
      type: 'prompt_share',
      tags: ['marketing', 'copywriting', 'business'],
      likes: 24,
      replies: 8,
      timeAgo: '2 hours ago',
      isLiked: false,
      isBookmarked: true
    },
    {
      id: '2',
      author: 'Alex Rodriguez',
      avatar: '🧑‍🎨',
      title: 'Challenge: Create the best creative writing prompt',
      content: 'Let\'s see who can create the most engaging creative writing prompt! The goal is to inspire a short story about time travel. Most upvoted prompt wins bragging rights! 🏆',
      type: 'challenge',
      tags: ['creative-writing', 'challenge', 'community'],
      likes: 18,
      replies: 15,
      timeAgo: '4 hours ago',
      isLiked: true,
      isBookmarked: false
    },
    {
      id: '3',
      author: 'Maya Patel',
      avatar: '👩‍🔬',
      title: 'How to make ChatGPT explain complex topics simply?',
      content: 'I\'m struggling to get consistent results when asking AI to explain complex scientific concepts in simple terms. Sometimes it\'s too technical, sometimes too basic. Any tips for finding the right balance?',
      type: 'question',
      tags: ['education', 'explanation', 'help'],
      likes: 12,
      replies: 6,
      timeAgo: '6 hours ago',
      isLiked: false,
      isBookmarked: false
    }
  ];

  const filterTypes = [
    { id: 'all', label: 'All Posts', icon: MessageSquare },
    { id: 'prompt_share', label: 'Prompt Shares', icon: Share2 },
    { id: 'challenge', label: 'Challenges', icon: Trophy },
    { id: 'question', label: 'Questions', icon: MessageSquare },
    { id: 'discussion', label: 'Discussions', icon: MessageSquare }
  ];

  const filteredPosts = mockPosts.filter(post => {
    const matchesFilter = activeFilter === 'all' || post.type === activeFilter;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'prompt_share': return 'bg-green-100 text-green-800';
      case 'challenge': return 'bg-purple-100 text-purple-800';
      case 'question': return 'bg-blue-100 text-blue-800';
      case 'discussion': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'prompt_share': return 'Prompt Share';
      case 'challenge': return 'Challenge';
      case 'question': return 'Question';
      case 'discussion': return 'Discussion';
      default: return 'Post';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Hub</h1>
        <p className="text-gray-600">Connect with fellow prompt engineers, share knowledge, and learn together</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 text-center">
          <div className="text-2xl font-bold text-blue-600">1,247</div>
          <div className="text-sm text-gray-600">Active Members</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 text-center">
          <div className="text-2xl font-bold text-green-600">3,891</div>
          <div className="text-sm text-gray-600">Prompts Shared</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 text-center">
          <div className="text-2xl font-bold text-purple-600">156</div>
          <div className="text-sm text-gray-600">Active Challenges</div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search posts, prompts, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* New Post Button */}
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            <span>New Post</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mt-4">
          {filterTypes.map(filter => {
            const Icon = filter.icon;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`
                  flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium transition-colors
                  ${activeFilter === filter.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-6">
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            {/* Post Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{post.avatar}</div>
                <div>
                  <h3 className="font-semibold text-gray-900">{post.author}</h3>
                  <p className="text-sm text-gray-500">{post.timeAgo}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(post.type)}`}>
                {getTypeLabel(post.type)}
              </span>
            </div>

            {/* Post Content */}
            <h2 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Post Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-4">
                <button className={`flex items-center space-x-1 text-sm transition-colors ${
                  post.isLiked ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
                }`}>
                  <ThumbsUp className="w-4 h-4" />
                  <span>{post.likes}</span>
                </button>
                <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-blue-600 transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  <span>{post.replies}</span>
                </button>
                <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-green-600 transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
              <button className={`p-1 transition-colors ${
                post.isBookmarked ? 'text-yellow-600' : 'text-gray-400 hover:text-yellow-600'
              }`}>
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-8">
        <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors">
          Load More Posts
        </button>
      </div>
    </div>
  );
};