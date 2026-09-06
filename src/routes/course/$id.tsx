import { createFileRoute, useParams } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getSingleCourseById } from '@/services/courseService'
import img from "../../../public/js.png";

export const Route = createFileRoute('/course/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = useParams({ from: '/course/$id' })

  const [course, setCourse] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchSingleCourse() {
      try {
        setLoading(true)

        const data = await getSingleCourseById(id)

        console.log('DATA:', data)

        setCourse(data)
      } catch (error) {
        console.error(error)
        setError('Failed to load course')
      } finally {
        setLoading(false)
      }
    }

    fetchSingleCourse()
  }, [id])

  if (loading) {
    return <div>Loading course...</div>
  }

  if (error) {
    return <div>{error}</div>
  }

  if (!course) {
    return <div>Course not found</div>
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* Thumbnail */}
      <div className="mb-6">
        <img
          src={img} // TODO: update here
          alt={course.courseTitle}
          className="w-full max-h-[400px] object-cover rounded-xl"
        />
      </div>

      {/* Course title */}
      <h1 className="text-4xl font-bold mb-3">
        {course.courseTitle}
      </h1>

      {/* Short description */}
      <p className="text-gray-600 mb-6">
        {course.shortDescription}
      </p>

      {/* Course information */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

        <div>
          <p className="text-sm text-gray-500">Level</p>
          <p className="font-semibold capitalize">
            {course.level}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Language</p>
          <p className="font-semibold">
            {course.language}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Status</p>
          <p className="font-semibold capitalize">
            {course.status}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Price</p>
          <p className="font-semibold">
            {course.isFree ? 'Free' : `₹${course.price}`}
          </p>
        </div>

      </div>

      {/* Description */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-3">
          About this course
        </h2>

        <p className="text-gray-700 leading-7">
          {course.description}
        </p>
      </section>

      {/* What you will learn */}
      {course.whatYouWillLearn && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">
            What you will learn
          </h2>

          <p>
            {course.whatYouWillLearn}
          </p>
        </section>
      )}

      {/* Requirements */}
      {course.requirements && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">
            Requirements
          </h2>

          <p>
            {course.requirements}
          </p>
        </section>
      )}

      {/* Tags */}
      {course.tags?.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-3">
            Tags
          </h2>

          <div className="flex gap-2 flex-wrap">
            {course.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-3 py-1 bg-gray-100 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        </section>
      )}

    </div>
  )
}