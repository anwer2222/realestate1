import Image from 'next/image';
import Link from 'next/link';

type Agent = {
  name: string;
  avatar?: string;
  phone?: string;
  email?: string;
};

const AgentCard: React.FC<{ agent: Agent }> = ({ agent }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 relative rounded-full overflow-hidden bg-slate-100">
          {agent.avatar ? (
            <Image src={agent.avatar} layout="fill" objectFit="cover" alt={agent.name} />
          ) : (
            <div className="flex items-center justify-center h-full text-slate-500">{agent.name.split(' ').map(n => n[0]).slice(0,2).join('')}</div>
          )}
        </div>

        <div className="flex-1">
          <div className="font-semibold text-slate-800">{agent.name}</div>
          <div className="text-sm text-slate-600">{agent.email}</div>
        </div>
      </div>

      <div className="mt-4 text-sm text-slate-600">
        <div>Phone: <Link href={`tel:${agent.phone}`} className="text-slate-800">{agent.phone}</Link></div>
        <div className="mt-2">
          <Link href={`mailto:${agent.email}`} className="inline-block bg-sky-600 text-white px-3 py-1 rounded-md text-sm">Email Agent</Link>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;