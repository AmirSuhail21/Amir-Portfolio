
"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function moveProject(
  projectId: string,
  direction: "up" | "down"
) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Unauthorized." };
  }

  const { data: isAdmin, error: adminError } =
    await supabase.rpc("is_admin");

  if (adminError || !isAdmin) {
    return { success: false, error: "Admin access required." };
  }

  const { data: projects, error } = await supabase
    .from("projects")
    .select("id, sort_order")
    .order("sort_order", { ascending: true });

  if (error || !projects) {
    return {
      success: false,
      error: error?.message ?? "Could not load projects.",
    };
  }

  const currentIndex = projects.findIndex(
    (project) => project.id === projectId
  );

  if (currentIndex === -1) {
    return { success: false, error: "Project not found." };
  }

  const targetIndex =
    direction === "up" ? currentIndex - 1 : currentIndex + 1;

  if (targetIndex < 0 || targetIndex >= projects.length) {
    return { success: true };
  }

  const current = projects[currentIndex];
  const target = projects[targetIndex];

  const temporaryOrder =
    Math.max(...projects.map((project) => project.sort_order)) + 1;

  const firstUpdate = await supabase
    .from("projects")
    .update({ sort_order: temporaryOrder })
    .eq("id", current.id);

  if (firstUpdate.error) {
    return { success: false, error: firstUpdate.error.message };
  }

  const secondUpdate = await supabase
    .from("projects")
    .update({ sort_order: current.sort_order })
    .eq("id", target.id);

  if (secondUpdate.error) {
    await supabase
      .from("projects")
      .update({ sort_order: current.sort_order })
      .eq("id", current.id);

    return { success: false, error: secondUpdate.error.message };
  }

  const thirdUpdate = await supabase
    .from("projects")
    .update({ sort_order: target.sort_order })
    .eq("id", current.id);

  if (thirdUpdate.error) {
    await supabase
      .from("projects")
      .update({ sort_order: target.sort_order })
      .eq("id", target.id);

    await supabase
      .from("projects")
      .update({ sort_order: current.sort_order })
      .eq("id", current.id);

    return { success: false, error: thirdUpdate.error.message };
  }

  revalidatePath("/admin/projects");
  revalidatePath("/");

  return { success: true };
}export async function updateProjectDisplaySettings(
  showMoreProjects: boolean,
  initialVisibleProjects: number
) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Unauthorized." };
  }

  const { data: isAdmin, error: adminError } =
    await supabase.rpc("is_admin");

  if (adminError || !isAdmin) {
    return { success: false, error: "Admin access required." };
  }

  if (
    typeof showMoreProjects !== "boolean" ||
    !Number.isInteger(initialVisibleProjects) ||
    initialVisibleProjects < 1
  ) {
    return { success: false, error: "Invalid settings." };
  }

  const { error } = await supabase
    .from("portfolio_settings")
    .update({
      show_more_projects: showMoreProjects,
      initial_visible_projects: initialVisibleProjects,
      updated_at: new Date().toISOString(),
    })
    .eq("id", true);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/projects");
  revalidatePath("/");

  return { success: true };
}