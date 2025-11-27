import React, { useState } from "react";
import { Menu, X, Globe, Shield, Clock, DollarSign } from "lucide-react";
import "./Like49.scss";
const Like49Platform: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [currentPage, setCurrentPage] = useState(1);

  const services = [
    { name: "Instagram Followers", price: "$2.99", category: "Instagram" },
    { name: "Facebook Likes", price: "$1.99", category: "Facebook" },
    { name: "YouTube Views", price: "$4.99", category: "YouTube" },
    { name: "TikTok Followers", price: "$3.49", category: "TikTok" },
    { name: "Twitter Followers", price: "$2.49", category: "Twitter" },
    { name: "Instagram Likes", price: "$1.49", category: "Instagram" },
    { name: "YouTube Subscribers", price: "$5.99", category: "YouTube" },
    { name: "TikTok Likes", price: "$2.99", category: "TikTok" },
  ];

  const features = [
    {
      icon: <Clock className='w-12 h-12' />,
      title: "Fast Delivery",
      description:
        "Get your orders delivered quickly with our automated system",
    },
    {
      icon: <DollarSign className='w-12 h-12' />,
      title: "Best Prices",
      description: "Competitive pricing for all social media services",
    },
    {
      icon: <Shield className='w-12 h-12' />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your needs",
    },
  ];

  return (
    <div className='min-h-screen bg-gradient-to-br from-purple-50 to-blue-50'>
      {/* Section 1: Hero Section */}
      <section className='relative min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden'>
        <div className='container mx-auto px-4 py-12'>
          <div className='grid md:grid-cols-2 gap-8 items-center min-h-[90vh]'>
            {/* Left side - Text content */}
            <div className='space-y-6'>
              <h1 className='text-4xl md:text-5xl font-bold text-blue-400 mb-4'>
                LIKE37.VN
              </h1>
              <div className='w-24 h-1 bg-red-600 mb-6'></div>
              <h2 className='text-3xl md:text-4xl font-light text-blue-300 leading-relaxed'>
                Nền Tảng Được Tin Cậy
                <br />
                Và Phổ Biến Nhất Cho
                <br />
                Các Dịch Vụ Truyền
                <br />
                Thông Xã Hội
              </h2>
              <p className='text-gray-400 text-sm mt-8'>
                Công cụ Tiếp thị Truyền thông Xã hội Tự trọ Trong
                <br />
                Một mô bàn sẽ cồri!
              </p>
              <button className='mt-8 px-8 py-3 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition shadow-lg'>
                Đăng nhập / Đăng Ký
              </button>
            </div>

            {/* Right side - Social network illustration */}
            <div className='relative h-[600px] hidden md:block'>
              <div className='absolute inset-0 bg-gradient-to-br from-teal-300 via-blue-400 to-teal-200 rounded-full transform rotate-12 opacity-80'></div>

              {/* Globe/Map representation */}
              <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96'>
                <div className='relative w-full h-full'>
                  {/* Simulated avatar circles around the globe */}
                  <div className='absolute top-10 left-20 w-16 h-16 bg-blue-500 rounded-full border-4 border-white shadow-lg'></div>
                  <div className='absolute top-20 right-10 w-14 h-14 bg-orange-500 rounded-full border-4 border-white shadow-lg'></div>
                  <div className='absolute bottom-32 left-10 w-16 h-16 bg-teal-600 rounded-full border-4 border-white shadow-lg'></div>
                  <div className='absolute bottom-20 right-20 w-14 h-14 bg-yellow-500 rounded-full border-4 border-white shadow-lg'></div>
                  <div className='absolute top-1/2 left-0 w-12 h-12 bg-purple-500 rounded-full border-4 border-white shadow-lg'></div>
                  <div className='absolute top-1/3 right-0 w-14 h-14 bg-orange-400 rounded-full border-4 border-white shadow-lg'></div>
                </div>
              </div>

              {/* Social media icons on the right */}
              <div className='absolute right-0 top-20 space-y-4'>
                <div className='w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg'>
                  Z
                </div>
                <div className='w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg'>
                  f
                </div>
                <div className='w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center text-white shadow-lg'>
                  📞
                </div>
                <div className='w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-white shadow-lg'>
                  ✈
                </div>
              </div>

              {/* Decorative snowflakes */}
              <div className='absolute bottom-10 right-10 text-gray-300 text-4xl opacity-50'>
                ❄
              </div>
              <div className='absolute top-20 left-10 text-gray-300 text-2xl opacity-30'>
                ❄
              </div>
            </div>
          </div>
        </div>

        {/* Top right buttons */}
        <div className='absolute top-6 right-6 flex space-x-4'>
          <button className='px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition shadow'>
            Sign Up
          </button>
          <button className='px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow'>
            Login
          </button>
        </div>
      </section>

      {/* Section 2: Login/Registration & Features */}
      <section className='py-20 bg-gradient-to-br from-pink-100 to-purple-100 relative overflow-hidden'>
        <div className='container mx-auto px-4'>
          <div className='grid md:grid-cols-2 gap-12 items-center'>
            {/* Left side - Illustration */}
            <div className='relative h-[600px]'>
              {/* Main platform illustration */}
              <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
                <div
                  className='relative w-96 h-80 bg-gradient-to-br from-blue-300 to-blue-400 rounded-3xl shadow-2xl p-8 transform perspective-1000'
                  style={{ transform: "rotateX(5deg) rotateY(-5deg)" }}>
                  {/* Megaphone/Speaker icon */}
                  <div className='absolute -left-20 top-20 w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center shadow-xl'>
                    <div className='text-white text-6xl'>📢</div>
                  </div>

                  {/* People illustrations */}
                  <div className='absolute top-10 right-10 w-16 h-20 bg-blue-700 rounded-t-full'></div>
                  <div className='absolute bottom-10 left-10 w-16 h-20 bg-blue-700 rounded-t-full'></div>
                  <div className='absolute bottom-20 right-20 w-12 h-16 bg-yellow-400 rounded-t-full'></div>

                  {/* Chart/Graph bars */}
                  <div className='absolute top-10 left-10 flex space-x-2'>
                    <div className='w-8 h-24 bg-blue-800 rounded'></div>
                    <div className='w-8 h-32 bg-yellow-400 rounded'></div>
                  </div>

                  {/* Rating stars */}
                  <div className='absolute top-5 right-32 bg-blue-700 px-3 py-1 rounded shadow'>
                    <div className='text-yellow-400'>⭐⭐⭐</div>
                  </div>
                </div>
              </div>

              {/* Floating social media icons */}
              <div className='absolute top-10 left-5 w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center'>
                <span className='text-2xl'>👍</span>
              </div>
              <div className='absolute top-32 left-2 w-12 h-12 bg-pink-500 rounded-full shadow-lg flex items-center justify-center'>
                <span className='text-white text-xl'>❤️</span>
              </div>
              <div className='absolute bottom-40 left-8 w-14 h-14 bg-blue-500 rounded-lg shadow-lg flex items-center justify-center'>
                <span className='text-white text-2xl'>👍</span>
              </div>
              <div className='absolute top-20 right-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center'>
                <span className='text-xl'>😊</span>
              </div>
              <div className='absolute bottom-32 right-5 w-14 h-14 bg-blue-400 rounded-lg shadow-lg flex items-center justify-center'>
                <span className='text-white text-2xl'>👍</span>
              </div>
              <div className='absolute bottom-10 right-32 w-12 h-12 bg-pink-500 rounded-full shadow-lg flex items-center justify-center'>
                <span className='text-white text-xl'>❤️</span>
              </div>
              <div className='absolute top-5 left-32 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center'>
                <span className='text-xl'>😂</span>
              </div>
              <div className='absolute bottom-5 left-40 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center'>
                <span className='text-xl'>🌸</span>
              </div>

              {/* Decorative snowflakes */}
              <div className='absolute top-10 right-20 text-gray-300 text-3xl opacity-40'>
                ❄
              </div>
              <div className='absolute bottom-20 left-20 text-gray-300 text-2xl opacity-30'>
                ❄
              </div>
            </div>

            {/* Right side - Login Form */}
            <div className='relative'>
              <div className='bg-gray-900 p-8 rounded-2xl shadow-2xl'>
                {/* Logo header */}
                <div className='bg-yellow-500 text-white px-6 py-4 rounded-lg mb-6 flex items-center justify-between'>
                  <div>
                    <h2 className='text-3xl font-bold'>Like37 👍</h2>
                    <p className='text-sm'>Tăng Sức Mạnh cho mọi bài viết</p>
                  </div>
                  <button className='text-white hover:text-gray-200'>
                    Đăng nhập
                  </button>
                </div>

                {/* Login Form */}
                <div className='space-y-6'>
                  <div>
                    <label className='block text-gray-300 mb-2 text-sm'>
                      Tên đăng nhập:
                    </label>
                    <div className='relative'>
                      <span className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400'>
                        🔒
                      </span>
                      <input
                        type='text'
                        className='w-full bg-gray-800 text-white px-10 py-3 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500'
                        placeholder='Tên đăng nhập'
                      />
                      <span className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400'>
                        ❄
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className='flex justify-between items-center mb-2'>
                      <label className='block text-gray-300 text-sm'>
                        Mật khẩu:
                      </label>
                      <a
                        href='#'
                        className='text-blue-400 text-sm hover:underline'>
                        Quên mật khẩu?
                      </a>
                    </div>
                    <div className='relative'>
                      <span className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400'>
                        🔑
                      </span>
                      <input
                        type='password'
                        className='w-full bg-gray-800 text-white px-10 py-3 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500'
                        placeholder='Mật khẩu'
                      />
                      <span className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400'>
                        ❄
                      </span>
                    </div>
                  </div>

                  <div className='flex items-center justify-between'>
                    <div className='text-gray-400 text-sm'>
                      Chưa có tài khoản?{" "}
                      <a href='#' className='text-blue-400 hover:underline'>
                        Đăng ký
                      </a>
                    </div>
                    <button className='bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition'>
                      Đăng nhập
                    </button>
                  </div>

                  <div className='text-gray-400 text-sm'>
                    Bạn muốn xem thử chức năng?{" "}
                    <a href='#' className='text-blue-400 hover:underline'>
                      Xem thử
                    </a>
                  </div>

                  {/* Language Selection */}
                  <div>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className='w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500'>
                      <option value='VI'>Chọn Ngôn ngữ</option>
                      <option value='EN'>English</option>
                      <option value='ES'>Español</option>
                      <option value='FR'>Français</option>
                      <option value='DE'>Deutsch</option>
                      <option value='PT'>Português</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Social media icons on the right */}
              <div className='absolute -right-16 top-20 space-y-4 hidden xl:block'>
                <div className='w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg text-xl font-bold cursor-pointer hover:scale-110 transition'>
                  Zalo
                </div>
                <div className='w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-110 transition'>
                  <span className='text-2xl'>f</span>
                </div>
                <div className='w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center text-white shadow-lg text-xl cursor-pointer hover:scale-110 transition'>
                  📞
                </div>
                <div className='w-14 h-14 bg-blue-400 rounded-full flex items-center justify-center text-white shadow-lg text-xl cursor-pointer hover:scale-110 transition'>
                  ✈
                </div>
                <div className='w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm cursor-pointer hover:scale-110 transition'>
                  🌟
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Services & Pricing */}
      <section className='py-20 bg-gray-900 text-white relative'>
        <div className='container mx-auto px-4'>
          <h2 className='text-4xl font-bold text-center mb-12'>
            Bảng giá dịch vụ
          </h2>

          {/* Filters and Search */}
          <div className='flex flex-wrap items-center justify-between mb-8 gap-4'>
            <div className='flex items-center space-x-4'>
              <span className='text-gray-300'>Chọn dịch vụ</span>
              <select className='bg-gray-800 text-white px-4 py-2 rounded border border-gray-700 focus:outline-none focus:border-blue-500'>
                <option>Tất cả</option>
                <option>TikTok</option>
                <option>Instagram</option>
                <option>Facebook</option>
                <option>Twitter</option>
              </select>
              <span className='text-gray-400'>❄</span>
            </div>

            <div className='flex items-center space-x-4'>
              <span className='text-gray-300'>Xem</span>
              <select className='bg-gray-800 text-white px-4 py-2 rounded border border-gray-700 focus:outline-none focus:border-blue-500'>
                <option>10</option>
                <option>25</option>
                <option>50</option>
                <option>100</option>
              </select>
              <span className='text-gray-300'>mục</span>
            </div>

            <div className='flex items-center space-x-4'>
              <span className='text-gray-400'>❄</span>
              <span className='text-gray-300'>Tìm:</span>
              <input
                type='text'
                className='bg-gray-800 text-white px-4 py-2 rounded border border-gray-700 focus:outline-none focus:border-blue-500'
                placeholder=''
              />
            </div>
          </div>

          {/* Services Table */}
          <div className='bg-gray-800 rounded-lg overflow-hidden shadow-2xl mb-8'>
            <table className='w-full'>
              <thead>
                <tr className='border-b border-gray-700'>
                  <th className='text-left px-6 py-4 text-gray-300 font-semibold'>
                    Tên dịch vụ <span className='text-gray-600'>▼</span>
                  </th>
                  <th className='text-left px-6 py-4 text-gray-300 font-semibold'>
                    Giá dịch vụ (Cộng tác viên){" "}
                    <span className='text-gray-600'>⚙</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className='border-b border-gray-700 hover:bg-gray-750 transition'>
                  <td className='px-6 py-4'>Đánh giá 5 Sao</td>
                  <td className='px-6 py-4 text-blue-400'>1,552.5 ₫</td>
                </tr>
                <tr className='border-b border-gray-700 hover:bg-gray-750 transition'>
                  <td className='px-6 py-4'>Điểm chiến đấu (PK) Tiktok</td>
                  <td className='px-6 py-4 text-blue-400'>18.6 ₫</td>
                </tr>
                <tr className='border-b border-gray-700 hover:bg-gray-750 transition relative'>
                  <td className='px-6 py-4 flex items-center'>
                    Yêu thích Tiktok
                    <span className='ml-4 text-gray-500'>❄</span>
                  </td>
                  <td className='px-6 py-4 text-blue-400'>9.2 ₫</td>
                </tr>
                <tr className='border-b border-gray-700 hover:bg-gray-750 transition'>
                  <td className='px-6 py-4'>Vip View Twitter</td>
                  <td className='px-6 py-4 text-blue-400'>19.6 ₫</td>
                </tr>
                <tr className='border-b border-gray-700 hover:bg-gray-750 transition'>
                  <td className='px-6 py-4'>Vip View TikTok</td>
                  <td className='px-6 py-4 text-blue-400'>23 ₫</td>
                </tr>
                <tr className='border-b border-gray-700 hover:bg-gray-750 transition'>
                  <td className='px-6 py-4'>Vip Share Theo Tháng</td>
                  <td className='px-6 py-4 text-blue-400'>14,850 ₫</td>
                </tr>
                <tr className='border-b border-gray-700 hover:bg-gray-750 transition relative'>
                  <td className='px-6 py-4 flex items-center'>
                    VIP Mắt Theo Tháng
                    <span className='ml-4 text-gray-500'>❄</span>
                  </td>
                  <td className='px-6 py-4 text-blue-400 flex items-center'>
                    3.5 ₫<span className='ml-auto text-gray-500'>❄</span>
                  </td>
                </tr>
                <tr className='border-b border-gray-700 hover:bg-gray-750 transition'>
                  <td className='px-6 py-4'>Vip Love TikTok</td>
                  <td className='px-6 py-4 text-blue-400'>567 ₫</td>
                </tr>
                <tr className='border-b border-gray-700 hover:bg-gray-750 transition'>
                  <td className='px-6 py-4 flex items-center'>
                    VIP Like Theo Tháng
                    <span className='ml-4 text-gray-500'>❄</span>
                  </td>
                  <td className='px-6 py-4 text-blue-400'>1,417.5 ₫</td>
                </tr>
                <tr className='hover:bg-gray-750 transition'>
                  <td className='px-6 py-4'>Vip Like Instagram</td>
                  <td className='px-6 py-4 text-blue-400 flex items-center'>
                    1,012.5 ₫<span className='ml-auto text-gray-500'>❄</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pagination and Info */}
          <div className='flex flex-wrap items-center justify-between gap-4'>
            <div className='text-gray-400 text-sm'>
              Đang xem 1 đến 10 trong tổng số 65 mục
            </div>

            <div className='flex items-center space-x-2'>
              <button className='px-4 py-2 bg-gray-800 text-gray-400 rounded hover:bg-gray-700 transition border border-gray-700'>
                Trước
              </button>
              {[1, 2, 3, 4, 5, 6, 7].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-2 rounded transition border ${
                    currentPage === page
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-gray-800 text-gray-300 hover:bg-gray-700 border-gray-700"
                  }`}>
                  {page}
                </button>
              ))}
              <button className='px-4 py-2 bg-gray-800 text-gray-300 rounded hover:bg-gray-700 transition border border-gray-700'>
                Tiếp
              </button>
            </div>

            <div className='text-orange-400 text-sm'>
              * Giá dành cho cấp bậc cộng tác viên
            </div>
          </div>
        </div>

        {/* Floating social media icons on the right */}
        <div className='fixed right-6 top-1/2 transform -translate-y-1/2 space-y-4 z-50 hidden lg:block'>
          <div className='w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg text-xs font-bold cursor-pointer hover:scale-110 transition'>
            Zalo
          </div>
          <div className='w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-110 transition'>
            <span className='text-2xl'>f</span>
          </div>
          <div className='w-14 h-14 bg-blue-400 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-110 transition'>
            <span className='text-3xl'>❄</span>
          </div>
          <div className='w-14 h-14 bg-blue-400 rounded-full flex items-center justify-center text-white shadow-lg text-xl cursor-pointer hover:scale-110 transition'>
            ✈
          </div>
        </div>

        {/* Decorative snowflakes */}
        <div className='absolute top-20 right-40 text-gray-700 text-3xl opacity-40'>
          ❄
        </div>
        <div className='absolute bottom-32 left-20 text-gray-700 text-2xl opacity-30'>
          ❄
        </div>
        <div className='absolute top-1/2 right-1/4 text-gray-700 text-2xl opacity-30'>
          ❄
        </div>

        {/* Chat support button */}
        <div className='fixed bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-110 transition z-50'>
          <span className='text-2xl'>💬</span>
        </div>
      </section>

      {/* Section 4: Features */}
      <section className='py-20 bg-gradient-to-br from-gray-800 to-gray-900 text-white relative overflow-hidden'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-4'>
            <h2 className='text-4xl font-bold mb-4'>
              Trải nghiệm dịch vụ hoàn hảo!
            </h2>
            <div className='w-64 h-1 bg-red-600 mx-auto'></div>
          </div>

          <div className='grid md:grid-cols-3 gap-12 mt-16 relative z-10'>
            {/* Fast Service */}
            <div className='text-center relative'>
              <div className='flex justify-center mb-6'>
                <div className='w-32 h-32 flex items-center justify-center'>
                  <svg
                    className='w-24 h-24 text-teal-500'
                    viewBox='0 0 100 100'
                    fill='currentColor'>
                    <path d='M50 10 L30 30 L40 30 L40 60 L35 60 L50 80 L65 60 L60 60 L60 30 L70 30 Z' />
                    <circle
                      cx='25'
                      cy='45'
                      r='3'
                      fill='currentColor'
                      opacity='0.6'
                    />
                    <circle
                      cx='75'
                      cy='35'
                      r='2'
                      fill='currentColor'
                      opacity='0.6'
                    />
                    <path d='M35 25 L45 20 L40 28 Z' opacity='0.7' />
                  </svg>
                </div>
              </div>
              <h3 className='text-2xl font-bold mb-4'>Nhanh</h3>
              <p className='text-gray-300 leading-relaxed'>
                Chúng tôi sử dụng những công
                <br />
                cụ tốt nhất để mang đến cho
                <br />
                bạn trải nghiệm tuyệt vời nhất.
              </p>
              <div className='absolute top-0 left-10 text-gray-600 text-2xl'>
                ❄
              </div>
              <div className='absolute bottom-10 left-0 text-gray-600 text-xl'>
                ❄
              </div>
              <div className='absolute top-20 left-0 text-gray-700 text-lg'>
                ✦
              </div>
              <div className='absolute top-5 right-5 text-gray-700 text-sm'>
                ✦
              </div>
            </div>

            {/* Best Price */}
            <div className='text-center relative'>
              <div className='flex justify-center mb-6'>
                <div className='w-32 h-32 flex items-center justify-center'>
                  <div className='relative'>
                    <div className='w-24 h-28 bg-red-600 rounded-t-full flex items-center justify-center'>
                      <span className='text-4xl font-bold text-white'>$</span>
                    </div>
                    <div className='w-24 h-4 bg-red-700 rounded-b'></div>
                  </div>
                </div>
              </div>
              <h3 className='text-2xl font-bold mb-4'>Giá Tốt</h3>
              <p className='text-gray-300 leading-relaxed'>
                Chúng tôi tự hào đưa ra mức
                <br />
                giá thấp nhất, mang lại cho
                <br />
                bạn sự tiết kiệm và giá trị tốt
                <br />
                nhất.
              </p>
              <div className='mt-6'>
                <p className='text-gray-400 text-sm mb-2'>
                  Click tham gia ngay
                </p>
                <div className='flex justify-center mb-4'>
                  <span className='text-gray-500'>↓</span>
                </div>
                <button className='bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition shadow-lg text-lg'>
                  ĐĂNG NHẬP NGAY
                </button>
              </div>
              <div className='absolute bottom-20 right-5 text-gray-600 text-2xl'>
                ❄
              </div>
            </div>

            {/* 24/7 Support */}
            <div className='text-center relative'>
              <div className='flex justify-center mb-6'>
                <div className='w-32 h-32 flex items-center justify-center'>
                  <div className='relative'>
                    <div className='w-24 h-24 border-8 border-blue-600 rounded-full flex items-center justify-center'>
                      <span className='text-3xl'>ℹ️</span>
                    </div>
                    <div className='absolute -top-2 -right-2 w-8 h-8 bg-blue-700 rounded-full'></div>
                  </div>
                </div>
              </div>
              <h3 className='text-2xl font-bold mb-4'>Hỗ trợ 24/7</h3>
              <p className='text-gray-300 leading-relaxed'>
                Chúng tôi sẵn sàng hỗ trợ bạn
                <br />
                mọi lúc, mọi nơi - 24/7, để đảm
                <br />
                bảo bạn có trải nghiệm tuyệt
                <br />
                với nhất.
              </p>
              <div className='absolute top-10 right-10 text-gray-600 text-3xl'>
                ❄
              </div>
              <div className='absolute top-5 right-0 text-gray-600 text-2xl'>
                ❄
              </div>
              <div className='absolute bottom-5 right-0 text-gray-700 text-lg'>
                ✦
              </div>
            </div>
          </div>
        </div>

        {/* Decorative snowflakes */}
        <div className='absolute top-10 left-20 text-gray-700 text-3xl opacity-30'>
          ❄
        </div>
        <div className='absolute top-5 right-40 text-gray-700 text-2xl opacity-40'>
          ❄
        </div>
        <div className='absolute bottom-20 left-1/4 text-gray-700 text-xl opacity-25'>
          ✦
        </div>

        {/* Fixed social media icons on the right */}
        <div className='fixed right-6 top-1/2 transform -translate-y-1/2 space-y-4 z-50 hidden lg:block'>
          <div className='relative'>
            <div className='w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg text-xs font-bold cursor-pointer hover:scale-110 transition'>
              Zalo
            </div>
            <div className='absolute -top-2 -right-2 text-white text-2xl'>
              ❄
            </div>
          </div>
          <div className='w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-110 transition'>
            <span className='text-2xl'>f</span>
          </div>
          <div className='w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center text-white shadow-lg text-xl cursor-pointer hover:scale-110 transition'>
            📞
          </div>
          <div className='w-14 h-14 bg-blue-400 rounded-full flex items-center justify-center text-white shadow-lg text-xl cursor-pointer hover:scale-110 transition'>
            ✈
          </div>
        </div>

        {/* Chat support button */}
        <div className='fixed bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-110 transition z-50'>
          <span className='text-2xl'>💬</span>
        </div>
      </section>

      {/* Section 5: Why Choose Us */}
      <section className='py-20 bg-gradient-to-br from-teal-700 to-teal-900 text-white relative overflow-hidden'>
        <div className='container mx-auto px-4'>
          <h2 className='text-4xl font-bold text-center mb-16'>
            Tại sao bạn nên chọn Dịch vụ của chúng tôi
          </h2>

          <div className='grid md:grid-cols-3 gap-12 relative z-10'>
            {/* Experience */}
            <div className='text-center relative'>
              <div className='flex justify-center mb-6'>
                <div className='w-24 h-24 flex items-center justify-center'>
                  <svg
                    className='w-20 h-20 text-white'
                    viewBox='0 0 100 100'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='4'>
                    <circle cx='50' cy='50' r='30' />
                    <circle cx='50' cy='50' r='5' fill='currentColor' />
                    <line x1='50' y1='50' x2='50' y2='25' />
                    <line x1='50' y1='50' x2='70' y2='50' />
                    <circle cx='50' cy='20' r='3' fill='currentColor' />
                    <circle cx='80' cy='50' r='3' fill='currentColor' />
                    <circle cx='20' cy='50' r='3' fill='currentColor' />
                    <circle cx='50' cy='80' r='3' fill='currentColor' />
                  </svg>
                </div>
              </div>
              <p className='text-gray-200 leading-relaxed text-base'>
                Với nền tảng kinh nghiệm dày
                <br />
                dặn trong lĩnh vực Marketing
                <br />
                trên Internet, chúng tôi tự tin
                <br />
                mang đến dịch vụ chuyên
                <br />
                nghiệp và hiệu quả cho khách
                <br />
                hàng.
              </p>
              <div className='absolute top-5 right-10 text-teal-400 text-2xl'>
                ❄
              </div>
              <div className='absolute bottom-5 left-5 text-teal-400 text-xl'>
                ❄
              </div>
            </div>

            {/* Always KPI */}
            <div className='text-center relative'>
              <div className='flex justify-center mb-6'>
                <div className='w-24 h-24 flex items-center justify-center'>
                  <svg
                    className='w-20 h-20 text-white'
                    viewBox='0 0 100 100'
                    fill='currentColor'>
                    <circle cx='30' cy='70' r='8' />
                    <circle cx='50' cy='50' r='10' />
                    <circle cx='70' cy='30' r='8' />
                    <path
                      d='M30 70 Q40 60 50 50 Q60 40 70 30'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='3'
                    />
                  </svg>
                </div>
              </div>
              <p className='text-gray-200 leading-relaxed text-base'>
                Luôn lấy KPI là chỉ tiêu cho sự
                <br />
                hiểu quả công việc. Chúng tôi
                <br />
                hiểu rằng giúp KH đạt hiểu quả
                <br />
                cao cũng chính là giúp chúng
                <br />
                tôi ngày càng phát triển.
              </p>
              <div className='mt-8'>
                <button className='bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition shadow-lg text-lg'>
                  ĐĂNG NHẬP NGAY
                </button>
              </div>
            </div>

            {/* Team */}
            <div className='text-center relative'>
              <div className='flex justify-center mb-6'>
                <div className='w-24 h-24 flex items-center justify-center'>
                  <svg
                    className='w-20 h-20 text-white'
                    viewBox='0 0 100 100'
                    fill='currentColor'>
                    <circle cx='35' cy='30' r='10' />
                    <circle cx='65' cy='30' r='10' />
                    <circle cx='50' cy='50' r='10' />
                    <path
                      d='M35 40 Q35 50 30 60 L40 60 Q35 50 35 40'
                      opacity='0.8'
                    />
                    <path
                      d='M65 40 Q65 50 70 60 L60 60 Q65 50 65 40'
                      opacity='0.8'
                    />
                    <path
                      d='M50 60 Q50 70 45 80 L55 80 Q50 70 50 60'
                      opacity='0.8'
                    />
                  </svg>
                </div>
              </div>
              <p className='text-gray-200 leading-relaxed text-base'>
                Đội ngũ nhân sự trẻ trung và
                <br />
                năng động của chúng tôi
                <br />
                cam kết mang lại kết quả
                <br />
                tuyệt vời cho từng dự án.
              </p>
              <div className='absolute top-0 right-5 text-teal-400 text-2xl'>
                ❄
              </div>
              <div className='absolute top-40 right-0 text-teal-300 text-3xl'>
                ❄
              </div>
            </div>
          </div>
        </div>

        {/* Decorative snowflakes */}
        <div className='absolute top-10 left-10 text-teal-400 text-3xl opacity-40'>
          ❄
        </div>
        <div className='absolute bottom-10 right-20 text-teal-400 text-2xl opacity-30'>
          ❄
        </div>

        {/* Fixed social media icons on the right */}
        <div className='fixed right-6 top-1/2 transform -translate-y-1/2 space-y-4 z-50 hidden lg:block'>
          <div className='w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg text-xs font-bold cursor-pointer hover:scale-110 transition'>
            Zalo
          </div>
          <div className='w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-110 transition'>
            <span className='text-2xl'>f</span>
          </div>
          <div className='relative'>
            <div className='w-14 h-14 bg-white rounded-full flex items-center justify-center text-blue-700 shadow-lg text-3xl cursor-pointer hover:scale-110 transition'>
              ❄
            </div>
          </div>
          <div className='w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center text-white shadow-lg text-xl cursor-pointer hover:scale-110 transition'>
            📞
          </div>
          <div className='w-14 h-14 bg-blue-400 rounded-full flex items-center justify-center text-white shadow-lg text-xl cursor-pointer hover:scale-110 transition'>
            ✈
          </div>
        </div>
      </section>

      {/* Section 6: Achievements */}
      <section className='py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-4'>
            <h2 className='text-5xl font-bold text-red-600 mb-4'>THÀNH TỰU</h2>
            <h3 className='text-4xl font-light text-blue-400 mb-6'>
              Thành tựu đã đạt được của chúng tôi!
            </h3>
            <div className='w-48 h-1 bg-gray-800 mx-auto mb-8'></div>
          </div>

          <p className='text-center text-gray-500 mb-16 text-lg leading-relaxed'>
            Với kinh nghiệm hơn 3 năm trong lĩnh vực Marketing giúp hơn 3000+
            doanh nghiệp, cũng như cá nhân
            <br />
            hiện diện thương xuyên trong môi trường Internet ngày càng bùng nổ
            giai đoạn 4.0.
          </p>

          <div className='grid md:grid-cols-4 gap-8 mb-12 relative z-10'>
            {/* Stat 1 */}
            <div className='text-center relative'>
              <div className='text-6xl font-bold text-red-600 mb-3'>3000+</div>
              <div className='text-xl text-blue-400'>
                Đối tác doanh
                <br />
                nghiệp
              </div>
              <div className='absolute -top-5 left-5 text-gray-300 text-2xl'>
                ❄
              </div>
              <div className='absolute bottom-0 right-10 text-gray-300 text-3xl'>
                ❄
              </div>
            </div>

            {/* Stat 2 */}
            <div className='text-center relative'>
              <div className='text-6xl font-bold text-red-600 mb-3'>200%</div>
              <div className='text-xl text-blue-400'>
                Doanh thu tăng từ
                <br />
                Marketing
              </div>
              <div className='absolute top-5 left-10 text-gray-300 text-2xl'>
                ✦
              </div>
            </div>

            {/* Stat 3 */}
            <div className='text-center relative'>
              <div className='text-6xl font-bold text-red-600 mb-3'>98%</div>
              <div className='text-xl text-blue-400'>
                Khách hàng
                <br />
                hài lòng
              </div>
              <div className='absolute top-20 left-5 text-gray-300 text-3xl'>
                ❄
              </div>
            </div>

            {/* Stat 4 */}
            <div className='text-center relative'>
              <div className='text-6xl font-bold text-red-600 mb-3'>300+</div>
              <div className='text-xl text-blue-400'>
                Chiến dịch
                <br />
                truyền thông
              </div>
            </div>
          </div>

          <div className='text-center mt-12'>
            <button className='bg-red-600 text-white px-12 py-4 rounded-full font-bold hover:bg-red-700 transition shadow-lg text-lg uppercase'>
              Tham gia ngay
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className='absolute bottom-10 right-32 text-gray-300 text-5xl opacity-30'>
          ❄
        </div>

        {/* Teal bar at top */}
        <div className='absolute top-0 left-0 right-0 h-3 bg-teal-700'></div>

        {/* Fixed social media icons */}
        <div className='fixed right-6 top-1/2 transform -translate-y-1/2 space-y-4 z-50 hidden lg:block'>
          <div className='w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg text-xs font-bold cursor-pointer hover:scale-110 transition'>
            Zalo
          </div>
          <div className='w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-110 transition'>
            <span className='text-2xl'>f</span>
          </div>
          <div className='w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center text-white shadow-lg text-xl cursor-pointer hover:scale-110 transition'>
            📞
          </div>
          <div className='w-14 h-14 bg-blue-400 rounded-full flex items-center justify-center text-white shadow-lg text-xl cursor-pointer hover:scale-110 transition'>
            ✈
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-gray-900 text-white py-12 relative'>
        <div className='absolute top-0 left-0 right-0 h-1 bg-teal-700'></div>

        <div className='container mx-auto px-4'>
          <div className='grid md:grid-cols-4 gap-8 mb-8'>
            {/* About */}
            <div>
              <h3 className='text-xl font-bold mb-4 text-blue-400'>
                Về Chúng Tôi
              </h3>
              <p className='text-gray-400 text-sm leading-relaxed'>
                Like37.VN - Nền tảng được tin cậy và phổ biến nhất cho các dịch
                vụ truyền thông xã hội tại Việt Nam.
              </p>
            </div>

            {/* Services */}
            <div>
              <h3 className='text-xl font-bold mb-4 text-blue-400'>Dịch Vụ</h3>
              <ul className='text-gray-400 text-sm space-y-2'>
                <li className='hover:text-white transition cursor-pointer'>
                  • TikTok Marketing
                </li>
                <li className='hover:text-white transition cursor-pointer'>
                  • Instagram Marketing
                </li>
                <li className='hover:text-white transition cursor-pointer'>
                  • Facebook Marketing
                </li>
                <li className='hover:text-white transition cursor-pointer'>
                  • YouTube Marketing
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className='text-xl font-bold mb-4 text-blue-400'>Hỗ Trợ</h3>
              <ul className='text-gray-400 text-sm space-y-2'>
                <li className='hover:text-white transition cursor-pointer'>
                  • Câu hỏi thường gặp
                </li>
                <li className='hover:text-white transition cursor-pointer'>
                  • Hướng dẫn sử dụng
                </li>
                <li className='hover:text-white transition cursor-pointer'>
                  • Chính sách
                </li>
                <li className='hover:text-white transition cursor-pointer'>
                  • Liên hệ
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className='text-xl font-bold mb-4 text-blue-400'>Liên Hệ</h3>
              <div className='text-gray-400 text-sm space-y-2'>
                <p>📧 support@like37.vn</p>
                <p>📞 Hotline: 1900 xxxx</p>
                <p>🕐 24/7 Support</p>
                <div className='flex space-x-3 mt-4'>
                  <div className='w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600 transition'>
                    <span className='text-xs font-bold'>Z</span>
                  </div>
                  <div className='w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition'>
                    <span className='text-sm'>f</span>
                  </div>
                  <div className='w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-500 transition'>
                    <span className='text-xs'>✈</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='border-t border-gray-800 pt-6 text-center'>
            <p className='text-gray-500 text-sm'>
              © 2024 Like37.VN. All rights reserved. | Designed with ❤️ for
              Vietnamese businesses
            </p>
          </div>
        </div>

        {/* Decorative snowflakes */}
        <div className='absolute bottom-10 left-10 text-gray-800 text-2xl opacity-40'>
          ❄
        </div>
        <div className='absolute top-20 right-20 text-gray-800 text-xl opacity-30'>
          ❄
        </div>
      </footer>
    </div>
  );
};

export default Like49Platform;
