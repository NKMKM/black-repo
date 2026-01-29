const BlogCard = ({ author = "Oliver Bennett", date = "18 Jan 2022", title }) => {
  return (
    <div className="flex flex-col gap-4 group cursor-pointer">
      {/* Image Placeholder */}
      <div className="w-full h-[250px] bg-[#a6a6a6] rounded-none group-hover:scale-105 transition-transform duration-300" />

      {/* Card Content */}
      <div className="flex flex-col gap-2">
        {/* Meta Info */}
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 bg-[#a6a6a6] rounded-full flex-shrink-0" />
          <span className="text-white">{author}</span>
          <div className="w-1.5 h-1.5 bg-[#f5c35b] rounded-full flex-shrink-0" />
          <span className="text-white/60">{date}</span>
        </div>

        {/* Title */}
        <p className="text-white text-lg font-medium group-hover:text-[#f5c35b] transition-colors">
          {title}
        </p>
      </div>
    </div>
  )
}

const LatestPosts = () => {
  const posts = [
    {
      author: "Oliver Bennett",
      date: "18 Jan 2022",
      title: "Lorem Ipsum Is a Dummy Text Used As The Heading Of a Blog"
    },
    {
      author: "Oliver Bennett",
      date: "18 Jan 2022",
      title: "Lorem Ipsum Is a Dummy Text Used As The Heading Of a Blog"
    },
    {
      author: "Oliver Bennett",
      date: "18 Jan 2022",
      title: "Lorem Ipsum Is a Dummy Text Used As The Heading Of a Blog"
    }
  ]

  return (
    <section id="blog" className="py-16 px-6 lg:px-24">
      <div className="max-w-[1800px] mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-4xl md:text-5xl mb-4">
            Latest Ongoings
          </h2>
          <p className="text-white/80 text-lg max-w-2xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla fringilla nunc in molestie feugiat. Nunc auctor consectetur elit, quis pulvina.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <BlogCard key={index} {...post} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default LatestPosts
