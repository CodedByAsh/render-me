import { NextRequest, NextResponse } from "next/server";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";
import { app } from "@/lib/firebase";

export async function GET(request: NextRequest) {
  const db = getFirestore(app);
  const uid = request.nextUrl.searchParams.get("uid");

  if (!uid) {
    return NextResponse.json({ error: "User ID is required" }, { status: 400 });
  }
  try {
    const docRef = doc(db, "resume", uid);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }
    return NextResponse.json(docSnap.data(), { status: 200 });
  } catch (_error) {
    return NextResponse.json(
      { error: "Failed to retrieve resume" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const jsonBody = await request.json();
    const { uid, formData } = jsonBody;

    if (!uid || !formData) {
      return NextResponse.json(
        { error: "No user ID or form data was found" },
        { status: 400 }
      );
    }

    const db = getFirestore(app);
    const resumeRef = doc(db, "resume", uid);

    await setDoc(resumeRef, formData, { merge: true });

    return NextResponse.json({ success: true });
  } catch (_error) {
    return NextResponse.json(
      { error: "Failed to upload data" },
      { status: 500 }
    );
  }
}
