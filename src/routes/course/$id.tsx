import { createFileRoute, useParams } from '@tanstack/react-router'
import { getSingleCourseById } from '@/services/courseService';

export const Route = createFileRoute('/course/$id')({
  component: RouteComponent,
})

function RouteComponent() {

  const { id } = useParams({ from: '/course/$id' });
  async function fetchSingleCrouse() {
    const data = await getSingleCourseById(id);
    console.log("DATA: ", data);
  }
  fetchSingleCrouse()
  return <div>Hello `/course/{id}`!</div>
}
