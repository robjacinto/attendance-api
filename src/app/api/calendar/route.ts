import pool from '@/app/lib/db';
import { NextResponse,NextRequest } from 'next/server';


export async function OPTIONS() {
  // Handle preflight request
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*", // or specify your frontend URL
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}


export async function GET() {
  const client = await pool.connect();
  try {
    const { rows } = await client.query('SELECT * FROM ScheduleEntry');
    
 return new NextResponse(JSON.stringify(rows), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // or your domain
      }
    });

  } finally {
    client.release();
  }
}

export async function POST(req: NextRequest) {
  
  const client = await pool.connect();
  try {
    const body = await req.json();
    const { user_id, date,status,entry_type } = body;

    if (!user_id || !date || !status || !entry_type) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // or your domain
      }});
    }

    const query = 'INSERT INTO ScheduleEntry (user_id, date,status,entry_type) VALUES ($1, $2, $3, $4) RETURNING *';
    const values = [user_id, date,status,entry_type];

    const result = await pool.query(query, values);

    return NextResponse.json({ user: result.rows[0] }, { status: 201,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // or your domain
      } });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // or your domain
      } });
  }
}


export async function PUT(req: NextRequest) {
  
  const client = await pool.connect();
  try {
    const body = await req.json();
    const { id, user_id, date,status,entry_type } = body;

    if (!id || !user_id || !date || !status || !entry_type) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // or your domain
      } });
    }

    const query = 'UPDATE ScheduleEntry SET user_id = $1,date=$2 ,status=$3,entry_type=$4 WHERE id = $5 RETURNING *';
    const values = [user_id, date,status,entry_type,id];

    const result = await pool.query(query, values);

    return NextResponse.json({ user: result.rows[0] }, { status: 201,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // or your domain
      } });
  } catch (err: any) {
    return NextResponse.json({ error: 'Internal Server Error'+err }, { status: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // or your domain
      } });
  }
}

export async function DELETE(req: NextRequest) {
  
  const client = await pool.connect();
  try {
    const body = await req.json();
    const { id } = body;

    if (!id ) {
      return NextResponse.json({ error: 'Request Invalid' }, { status: 400,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // or your domain
      }  });
    }

    const query = 'DELETE FROM ScheduleEntry WHERE id = $1 RETURNING *';
    const values = [id];

    const result = await pool.query(query, values);

    return NextResponse.json({ user: result.rows[0] }, { status: 201,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // or your domain
      }  });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // or your domain
      }  });
  }
}